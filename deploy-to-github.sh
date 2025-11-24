#!/bin/bash

# Deployment script for Dailymotion for Business Homepage
# This script will help you push the repository to GitHub

echo "================================================"
echo "  Dailymotion for Business - GitHub Deployment"
echo "================================================"
echo ""

# Check if remote already exists
if git remote | grep -q "origin"; then
    echo "✓ Remote 'origin' already configured"
    git remote -v
else
    echo "Setting up GitHub remote..."
    echo ""
    echo "Please enter your GitHub repository URL"
    echo "Example: https://github.com/miqmora/dm4biz-homepage.git"
    echo "or: git@github.com:miqmora/dm4biz-homepage.git"
    read -p "Repository URL: " REPO_URL
    
    if [ -z "$REPO_URL" ]; then
        echo "❌ No URL provided. Exiting."
        exit 1
    fi
    
    git remote add origin "$REPO_URL"
    echo "✓ Remote 'origin' configured"
fi

echo ""
echo "Pushing to GitHub..."
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "================================================"
    echo "  ✅ Successfully deployed to GitHub!"
    echo "================================================"
    echo ""
    echo "Your repository is now live at:"
    git remote get-url origin | sed 's/\.git$//' | sed 's/git@github.com:/https:\/\/github.com\//'
    echo ""
    echo "View your website:"
    echo "👉 Enable GitHub Pages in repository settings"
    echo "👉 Settings → Pages → Source: main branch"
    echo "👉 Your site will be live at: https://miqmora.github.io/[repo-name]/"
else
    echo ""
    echo "❌ Push failed. Please check your credentials and try again."
    exit 1
fi

