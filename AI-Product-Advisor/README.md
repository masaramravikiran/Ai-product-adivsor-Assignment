# AI Product Advisor

## Architecture
- App.js: Main component handling user input and state.
- components/ProductCard.js: Displays each product with reason.
- components/RecommendationList.js: Renders list of product cards.
- data/PRODUCT_CATALOG.js: Contains available products.
- utils/aiHelper.js: Handles API calls to the AI model.

## Approach
- User inputs query → state updates.
- AI API evaluates query vs. catalog → returns recommendations.
- Recommendations displayed in scrollable list with reasoning.

## File Structure
- App.js
- components/
- data/
- utils/
- README.md
- ai_conversation_log.md