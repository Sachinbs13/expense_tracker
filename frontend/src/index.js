import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GlobalProvider } from './context/globalContext';
import { GlobalStyle } from './styles/GlobalStyle';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <GlobalStyle />
    <GlobalProvider>
      <App />
    </GlobalProvider>
  </React.StrictMode>
);


/* 
Sure! Here's a simple breakdown of the `render` method:  

```jsx
root.render(
  <React.StrictMode>
    <GlobalStyle />
    <GlobalProvider>
      <App />
    </GlobalProvider>
  </React.StrictMode>
);
```

### **What’s Happening Here?**
1. **`React.StrictMode`**  
   - Acts like a helper in development mode.  
   - It checks for potential issues, like bad practices or deprecated features.  
   - Doesn’t affect production.

2. **`<GlobalStyle />`**  
   - Adds global CSS styles to the entire app.  
   - Useful for setting default fonts, colors, and other styles.

3. **`<GlobalProvider>`**  
   - Wraps the entire app inside a **global state provider**.  
   - This makes sure all components inside `<App />` can access shared data (like user info, theme, etc.).

4. **`<App />`**  
   - The **main component** of your app.  
   - It contains all other pages and features.

### **Final Thought**  
This structure ensures your app is:  
✅ Well-styled (with `GlobalStyle`)  
✅ Efficient (using `GlobalProvider` for shared data)  
✅ Debug-friendly (with `React.StrictMode`)  

Let me know if you need it even simpler! 🚀
*/