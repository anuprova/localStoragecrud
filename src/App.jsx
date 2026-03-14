
// import './App.css'

import { RouterProvider } from "react-router-dom"
import Routing from "./routes/Routing"
import { Provider } from "react-redux"
import { store } from "./hooks/redux-toolkit/store"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"

function App() {

   const [queryClient] = useState(() => new QueryClient());

  return (
    <>
    <QueryClientProvider client={queryClient}>
    <Provider store={store}>
    <RouterProvider router={Routing}/>
    </Provider>
    </QueryClientProvider>
    </>
  )
}

export default App
