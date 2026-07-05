/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

import { Home } from "./pages/Home";
import { Portfolio } from "./pages/Portfolio";
import { ProjectDetail } from "./pages/ProjectDetail";
import { OfferScope } from "./pages/OfferScope";
import { Checkout } from "./pages/Checkout";
import { PostPaymentOnboarding } from "./pages/PostPaymentOnboarding";
import { CRMGuide } from "./pages/CRMGuide";
import { Terms } from "./pages/Terms";
import { Privacy } from "./pages/Privacy";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow pt-20 lg:pt-[92px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:slug" element={<ProjectDetail />} />
            <Route path="/escopo" element={<OfferScope />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/onboarding-pos-pagamento" element={<PostPaymentOnboarding />} />
            <Route path="/crm" element={<CRMGuide />} />
            <Route path="/termos" element={<Terms />} />
            <Route path="/privacidade" element={<Privacy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
