echo "=== VERIFICATION SCRIPT ==="
echo "Checking if all fixes are applied..."

cd "C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\frontend\src\components"

# Check 1: Condition fix
echo "`n1. Checking condition fix:"
if (Select-String -Path "RecommendationSection.jsx" -Pattern "if \(!clothingColor \|\| !Array.isArray\(clothingColor\) \|\| clothingColor.length !== 3\)") {
    echo "   ✅ Condition is fixed!"
} else {
    echo "   ❌ Condition NOT fixed!"
}

# Check 2: Handler functions
echo "`n2. Checking handler functions:"
$handlers = @("handleTryItem", "handleTryStyle", "handleViewAllItems", "handleTryAnotherColor")
$missing = @()
foreach ($handler in $handlers) {
    if (Select-String -Path "RecommendationSection.jsx" -Pattern "const $handler =") {
        echo "   ✅ $handler found"
    } else {
        $missing += $handler
        echo "   ❌ $handler NOT found"
    }
}

# Check 3: Button onClick handlers
echo "`n3. Checking button onClick handlers:"
$buttons = Select-String -Path "RecommendationSection.jsx" -Pattern "onClick="
if ($buttons.Count -ge 4) {
    echo "   ✅ Found $($buttons.Count) buttons with onClick handlers"
} else {
    echo "   ❌ Only found $($buttons.Count) buttons with onClick (expected at least 4)"
}

# Summary
echo "`n=== SUMMARY ==="
if ($missing.Count -eq 0 -and $buttons.Count -ge 4) {
    echo "🎉 All fixes applied successfully!"
    echo "Next steps:"
    echo "1. Start backend server (python app.py)"
    echo "2. Start frontend server (npm start)"
    echo "3. Test the application at http://localhost:4028"
} else {
    echo "⚠️ Some fixes are missing"
    echo "Missing handlers: $($missing -join ', ')"
}
