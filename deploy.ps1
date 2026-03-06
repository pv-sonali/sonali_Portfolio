# Portfolio Deployment Script
# This script helps you deploy your portfolio to Vercel

Write-Host "🚀 P V Sonali Portfolio - Deployment Helper" -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-Not (Test-Path ".git")) {
    Write-Host "📦 Git not initialized. Initializing..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git initialized!" -ForegroundColor Green
}

# Check if there are uncommitted changes
$status = git status --porcelain
if ($status) {
    Write-Host "📝 Uncommitted changes found. Committing..." -ForegroundColor Yellow
    git add .
    $commitMessage = Read-Host "Enter commit message (or press Enter for default)"
    if ([string]::IsNullOrWhiteSpace($commitMessage)) {
        $commitMessage = "Update portfolio - $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
    }
    git commit -m $commitMessage
    Write-Host "✅ Changes committed!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Choose deployment option:" -ForegroundColor Cyan
Write-Host "1. Deploy to Vercel (Recommended)" -ForegroundColor White
Write-Host "2. Build for production only" -ForegroundColor White
Write-Host "3. Exit" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-3)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "🚀 Deploying to Vercel..." -ForegroundColor Cyan
        Write-Host ""
        
        # Check if Vercel CLI is installed
        $vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue
        
        if (-Not $vercelInstalled) {
            Write-Host "⚠️  Vercel CLI not found. Installing..." -ForegroundColor Yellow
            npm install -g vercel
        }
        
        Write-Host "Starting Vercel deployment..." -ForegroundColor Green
        Write-Host ""
        Write-Host "Follow the prompts:" -ForegroundColor Yellow
        Write-Host "- Set up and deploy? Y" -ForegroundColor Gray
        Write-Host "- Which scope? Choose your account" -ForegroundColor Gray
        Write-Host "- Link to existing project? N (first time)" -ForegroundColor Gray
        Write-Host "- Project name? (press Enter for default)" -ForegroundColor Gray
        Write-Host "- Directory? ./ (press Enter)" -ForegroundColor Gray
        Write-Host "- Override settings? N (press Enter)" -ForegroundColor Gray
        Write-Host ""
        
        vercel --prod
        
        Write-Host ""
        Write-Host "✅ Deployment complete!" -ForegroundColor Green
        Write-Host "🌐 Your portfolio is now live!" -ForegroundColor Cyan
    }
    
    "2" {
        Write-Host ""
        Write-Host "🔨 Building for production..." -ForegroundColor Cyan
        npm run build
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "✅ Build successful!" -ForegroundColor Green
            Write-Host "📦 Production files are in the .next folder" -ForegroundColor White
            Write-Host ""
            Write-Host "To test the production build locally:" -ForegroundColor Yellow
            Write-Host "npm start" -ForegroundColor Gray
        } else {
            Write-Host ""
            Write-Host "❌ Build failed. Please check the errors above." -ForegroundColor Red
        }
    }
    
    "3" {
        Write-Host "👋 Goodbye!" -ForegroundColor Cyan
        exit
    }
    
    default {
        Write-Host "❌ Invalid choice. Please run the script again." -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "Need help? Check QUICK-START.md" -ForegroundColor Yellow
Write-Host "===========================================" -ForegroundColor Cyan
