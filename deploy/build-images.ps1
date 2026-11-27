param(
    [string]$ImageTag = "latest",
    [string]$OutputDirectory = $PSScriptRoot
)
$ErrorActionPreference = "Stop"
$dockerOSType = & docker info --format "{{.OSType}}"
if ($LASTEXITCODE -ne 0) {
    throw "Start Docker Desktop and wait until its engine is ready."
}
if ($dockerOSType -ne "linux") {
    throw "Switch Docker Desktop to Linux containers."
}
if ($ImageTag -notmatch '^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,127}$') {
    throw "Invalid Docker image tag."
}
$temporaryEnvironment = Join-Path $PSScriptRoot (".env.build." + [guid]::NewGuid().ToString("N"))
try {
    $buildConfiguration = @(
        "IMAGE_TAG=$ImageTag",
        "POSTGRES_PASSWORD=build-only-not-for-deployment",
        "ACCESS_TOKEN_SECRET=build-only-not-for-deployment",
        "REFRESH_TOKEN_SECRET=build-only-not-for-deployment",
        "INITIAL_ADMIN_PASSWORD=build-only-not-for-deployment"
    )
    [IO.File]::WriteAllLines($temporaryEnvironment, $buildConfiguration, [Text.UTF8Encoding]::new($false))
    # Build sequentially to keep memory use predictable on the PC.
    foreach ($serviceName in @("migrate", "api", "admin", "site")) {
        & docker compose --env-file $temporaryEnvironment -f (Join-Path $PSScriptRoot "compose.yaml") build $serviceName
        if ($LASTEXITCODE -ne 0) { throw "Docker build failed for $serviceName."
        }
    }
    New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
    $imageArchive = Join-Path $OutputDirectory "portfolio-images.tar"
    & docker image save --output $imageArchive "portfolio-site:$ImageTag" "portfolio-api:$ImageTag" "portfolio-migrate:$ImageTag" "portfolio-admin:$ImageTag"
    if ($LASTEXITCODE -ne 0) { throw "Docker image export failed." }
    Write-Output "Saved $imageArchive"
} finally {
    if (Test-Path -LiteralPath $temporaryEnvironment) {
        Remove-Item -LiteralPath $temporaryEnvironment
    }
}
