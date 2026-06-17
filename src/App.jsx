import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import HooksPage from "./pages/HooksPage";
import HomePage from "./pages/HomePage";
import MainLayout from "./layouts/MainLayout";

export default function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<HomePage />} />
                        <Route path="products" element={<ProductsPage />} />
                        <Route path="hooks" element={<HooksPage />} />
                    </Route>

                    <Route path="*" element={<h2>Not found page</h2>} />
                </Routes>
            </BrowserRouter>
        </>
    )
}