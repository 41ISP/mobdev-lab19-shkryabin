import {createBrowserRouter} from "react-router-dom"
import Main from "./Pages/Main/Main"
import History from "./Pages/History/History"




export const router = createBrowserRouter ([
    {
        path:"/",
        element:<Main/>
    },
    {
        path:"/history",
        element:<History/>
    }
])