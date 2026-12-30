import { lazy, Suspense } from "react";
import { Route, Routes, type Location } from "react-router-dom";

import { PageSkeleton } from "@/components/site/PageSkeleton";

const UniversalError = lazy(() =>
  import("../components/common/UniversalError").then((module) => ({
    default: module.UniversalError,
  })),
);
const AboutPage = lazy(() =>
  import("../features/about/AboutPage").then((module) => ({
    default: module.AboutPage,
  })),
);
const BlogsPage = lazy(() =>
  import("../features/blogs/BlogsPage").then((module) => ({
    default: module.BlogsPage,
  })),
);
const BlogDetailsPage = lazy(() =>
  import("../features/blogs/BlogDetailsPage").then((module) => ({
    default: module.BlogDetailsPage,
  })),
);
const ClientsPage = lazy(() =>
  import("../features/clients/ClientsPage").then((module) => ({
    default: module.ClientsPage,
  })),
);
const ContactPage = lazy(() =>
  import("../features/contact/ContactPage").then((module) => ({
    default: module.ContactPage,
  })),
);
const DocumentDetailsPage = lazy(() =>
  import("../features/documents/DocumentDetailsPage").then((module) => ({
    default: module.DocumentDetailsPage,
  })),
);
const DocumentsPage = lazy(() =>
  import("../features/documents/DocumentsPage").then((module) => ({
    default: module.DocumentsPage,
  })),
);
const LandingPage = lazy(() =>
  import("../features/landingpage/LandingPage").then((module) => ({
    default: module.LandingPage,
  })),
);
const ProjectDetailsPage = lazy(() =>
  import("../features/projects/ProjectDetailsPage").then((module) => ({
    default: module.ProjectDetailsPage,
  })),
);
const ProjectsPage = lazy(() =>
  import("../features/projects/ProjectsPage").then((module) => ({
    default: module.ProjectsPage,
  })),
);
const ServiceDetailsPage = lazy(() =>
  import("../features/services/ServiceDetailsPage").then((module) => ({
    default: module.ServiceDetailsPage,
  })),
);
const ServicesPage = lazy(() =>
  import("../features/services/ServicesPage").then((module) => ({
    default: module.ServicesPage,
  })),
);
const CareerDetailsPage = lazy(() =>
  import("../features/careers/CareerDetailsPage").then((module) => ({
    default: module.CareerDetailsPage,
  })),
);
const Careers = lazy(() =>
  import("../features/careers/Careers").then((module) => ({
    default: module.Careers,
  })),
);
const PrivacyPolicyPage = lazy(() =>
  import("@/features/legal/PrivacyPolicyPage").then((module) => ({
    default: module.PrivacyPolicyPage,
  })),
);
const TermsOfServicePage = lazy(() =>
  import("@/features/legal/TermsOfServicePage").then((module) => ({
    default: module.TermsOfServicePage,
  })),
);

export function WebsiteRoutes({ location }: { location?: Location }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes location={location}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/resources" element={<DocumentsPage />} />
        <Route path="/resources/:id" element={<DocumentDetailsPage />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:id" element={<CareerDetailsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />
        <Route path="/404" element={<UniversalError type="not-found" />} />
        <Route path="*" element={<UniversalError type="not-found" />} />
      </Routes>
    </Suspense>
  );
}
