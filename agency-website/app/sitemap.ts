import { MetadataRoute } from 'next'
import { BLOG_POSTS } from '../src/data/blogData'
import { uaeLocations } from '../data/locations'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.asifdigital.agency';
  
  const routes = [
    "/",
    "/about",
    "/ai-agents-dubai",
    "/ai-app-development-dubai",
    "/ai-automation-abu-dhabi",
    "/ai-automation-agency-dubai",
    "/ai-automation-sharjah",
    "/ai-chatbots-dubai",
    "/whatsapp-chatbot-sharjah",
    "/ai-consulting-uae",
    "/ai-lead-generation-agency-dubai",
    "/ai-marketing-dubai",
    "/ai-seo-agency-dubai",
    "/ai-real-estate-agencies-dubai",
    "/ai-property-management-uae",
    "/real-estate",
    "/real-estate/whatsapp-ai-automation",
    "/real-estate/ai-lead-dashboard",
    "/real-estate/portal-lead-integration-dubai",
    "/real-estate/off-plan-ai-automation-dubai",
    "/real-estate/broker-ai-copilot-dubai",
    "/real-estate/ai-roi-calculator-dubai",
    "/real-estate-digital-solutions-uae",
    "/real-estate-crm-dubai",
    "/custom-crm-development-dubai",
    "/web-design-sharjah",
    "/arabic-ai-hub",
    "/blog",
    "/case-studies",
    "/contact",
    "/free-growth-audit",
    "/locations",
    "/portfolio",
    "/services",
    "/tools",
    "/tools/ai-website-grader",
    "/tools/ai-marketing-strategy-generator",
    "/tools/ad-spend-efficiency-analyzer",
    "/services/agentic-finance-uae",
    "/services/ai-hr-emirates",
    "/services/branding-agency-dubai-sharjah",
    "/services/ecommerce-website-development-dubai",
    "/services/graphic-design-agency-dubai-sharjah",
    "/services/logistics-resilience",
    "/services/ppc-google-ads-agency-dubai",
    "/services/seo-agency-dubai-sharjah-uae",
    "/services/social-media-management-dubai-uae",
    "/services/ui-ux-design-agency-dubai",
    "/services/web-design-dubai",
    "/services/web-development-dubai-uae",
    "/services/web-hosting-uae",
    "/services/website-maintenance-support-dubai",
    "/services/whatsapp-automation-gcc",
    "/sovereign-sales-agent",
    "/workflow-automation-uae",
    "/business-task-automation-dubai",
    "/services/interior-fitout-lead-generation-uae",
    "/hospitality-ai-automation-uae",
    "/ai-ppc-agency-dubai",
    "/products/expirywatch",
    "/products/ticketflow",

    "/ai-real-estate-uae",
    "/real-estate/property-management-ai-uae",
    "/services/creative-web-design-dubai",
    "/services/web-design-dubai-sharjah",
    "/privacy-policy",
    "/terms-of-service",  ];

  const staticUrls = routes.map((route) => {
    let priority = 0.8;
    if (route === "/") priority = 1.0;
    else if (route.includes("/services") || route.includes("/ai-") || route.includes("/products")) priority = 0.9;

    return {
      url: `${baseUrl}${route}`,
      changeFrequency: 'monthly' as const,
      priority,
    };
  });

  const blogUrls = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const locationUrls = uaeLocations.map((location) => ({
    url: `${baseUrl}/location/${location.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticUrls, ...blogUrls, ...locationUrls];
}
