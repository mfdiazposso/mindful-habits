# Script para crear estructura de carpetas
# Autor: Maria F
# Proyecto: MindfulHabits

Write-Host "🚀 Creando estructura de carpetas..." -ForegroundColor Cyan

# Array de todas las carpetas
$folders = @(
  "src/components/ui",
  "src/components/features/habits",
  "src/components/features/dashboard",
  "src/components/features/profile",
  "src/components/features/achievements",
  "src/components/layout",
  "src/lib/domain/entities",
  "src/lib/domain/repositories",
  "src/lib/application/use-cases",
  "src/lib/infrastructure/storage",
  "src/lib/infrastructure/api",
  "src/lib/utils",
  "src/lib/validation",
  "src/hooks",
  "src/stores",
  "src/types",
  "src/styles",
  "__tests__/unit",
  "__tests__/integration",
  "__tests__/e2e",
  "public/icons",
  "public/images"
)

# Crear cada carpeta
foreach ($folder in $folders) {
  New-Item -Path $folder -ItemType Directory -Force | Out-Null
  Write-Host "✓ Creada: $folder" -ForegroundColor Green
}

Write-Host "`n✅ ¡Estructura de carpetas creada exitosamente!" -ForegroundColor Green
Write-Host "📊 Total de carpetas: $($folders.Count)" -ForegroundColor Yellow