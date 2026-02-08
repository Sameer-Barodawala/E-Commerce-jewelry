Project Structure Explaination :
src/components/

common/: Reusable UI components (Header, Footer, Button)
products/: Product-specific components (ProductCard, ProductList)
cart/: Cart-specific components (CartItem, CartSummary, EmptyCart)

/src/pages/

Container components that compose multiple components
Handle page-level logic and layout

/src/store/

actions/: Action creators for Redux
reducers/: State slice reducers
types/: Action type constants
index.js: Store configuration

/src/services/

API communication layer
Centralized API calls using axios/fetch

/src/utils/

Helper functions
Constants and configuration