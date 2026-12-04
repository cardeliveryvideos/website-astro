// keystatic.config.ts
import { config, fields, collection, singleton } from "@keystatic/core";
import { DashboardOverlay } from "@components/keystatic/DashboardOverlay";

export default config({
  storage: {
    kind: "github",
    repo: "cardeliveryvideos/website-astro",
    clientId: (import.meta.env.PUBLIC_KEYSTATIC_GITHUB_CLIENT_ID ||
      "") as string,
  },

  ui: {
    brand: {
      name: "Car Delivery Videos Admin",
      mark: DashboardOverlay,
    },
    navigation: [
      "blog",
      "portfolio-photos",
      "portfolio-videos",
      "packages",
      "pageSeo",
      "siteSettings",
      "businessInfo",
    ],
  },

  singletons: {
    siteSettings: singleton({
      label: "Site Settings (SEO Defaults)",
      path: "src/content/site-settings/index",
      format: { data: "json" },
      schema: {
        defaultSeoTitle: fields.text({
          label: "Default SEO Title Template",
          description: 'e.g. "%s | Concept Photography"',
        }),
        defaultSeoDescription: fields.text({
          label: "Default Meta Description",
          multiline: true,
        }),
        defaultOgImage: fields.url({
          label: "Default OG/Share Image URL",
          description:
            "Upload at /admin-tools/upload-image, then paste the URL here.",
        }),
        twitterHandle: fields.text({
          label: "Twitter/X Handle",
          description: "e.g. @conceptphoto",
        }),
      },
    }),

    businessInfo: singleton({
      label: "Business Info (Schema Markup + Site Contact Info)",
      path: "src/content/business-info/index",
      format: { data: "json" },
      schema: {
        name: fields.text({ label: "Business Name" }),
        legalName: fields.text({
          label: "Legal Name (optional)",
          description:
            "For schema markup — defaults to Business Name (uppercased) if left blank",
        }),
        logoUrl: fields.url({ label: "Logo Image URL" }),
        phone: fields.text({ label: "Phone Number" }),
        email: fields.text({ label: "Contact Email" }),
        streetAddress: fields.text({ label: "Street Address" }),
        city: fields.text({ label: "City" }),
        state: fields.text({ label: "State" }),
        postalCode: fields.text({ label: "Postal Code" }),
        country: fields.text({ label: "Country", defaultValue: "IN" }),
        latitude: fields.number({ label: "Latitude" }),
        longitude: fields.number({ label: "Longitude" }),
        openingHours: fields.array(
          fields.object({
            days: fields.text({ label: "Days", description: 'e.g. "Mo-Sa"' }),
            opens: fields.text({
              label: "Opens (24h)",
              description: 'e.g. "09:00"',
            }),
            closes: fields.text({
              label: "Closes (24h)",
              description: 'e.g. "20:00"',
            }),
          }),
          {
            label: "Opening Hours",
            itemLabel: (props) => props.fields.days.value || "Hours",
          },
        ),
        socialLinks: fields.array(
          fields.object({
            platform: fields.select({
              label: "Platform",
              options: [
                { label: "Instagram", value: "instagram" },
                { label: "Facebook", value: "facebook" },
                { label: "YouTube", value: "youtube" },
                { label: "Pinterest", value: "pinterest" },
              ],
              defaultValue: "instagram",
            }),
            url: fields.url({ label: "Profile URL" }),
          }),
          {
            label: "Social Profiles",
            itemLabel: (props) => props.fields.platform.value || "Profile",
          },
        ),
      },
    }),
  },

  collections: {
    blog: collection({
      label: "Blog Posts",
      slugField: "title",
      path: "src/content/blog/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({
          label: "Short Description",
          description: "Used on blog cards and as fallback SEO description",
          multiline: true,
        }),
        category: fields.text({
          label: "Category",
          description:
            'e.g. "Car Delivery", "Bike Delivery", "Photography Tips"',
        }),
        audience: fields.text({ label: "Strategic Focus / Audience" }),
        date: fields.date({
          label: "Published Date",
          defaultValue: { kind: "today" },
        }),
        heroImage: fields.url({
          la  bel: "Hero Image URL",
          directory: "public/images/blog",
          publicPath: "/images/blog/",
          description:
            "Upload at /admin-tools/upload-image, then paste the URL here.",
        }),
        heroImageAlt: fields.text({ label: "Image Alt Text" }),
        seoTitle: fields.text({ label: "SEO Title Override (optional)" }),
        seoDescription: fields.text({
          label: "SEO Description Override (optional)",
          multiline: true,
        }),
        content: fields.mdx({ label: "Post Content" }),
      },
    }),

    "portfolio-photos": collection({
      label: "Portfolio Photos",
      slugField: "caption",
      path: "src/content/portfolio-photos/*",
      format: { data: "json" },
      schema: {
        caption: fields.slug({
          name: {
            label: "Internal Name",
            description:
              "Used for the file slug only — not shown on the site unless you leave Caption blank below.",
          },
        }),
        order: fields.integer({
          label: "Display Order",
          description: "Lower numbers appear first in the grid",
          defaultValue: 1,
        }),
        image: fields.url({
          label: "Photo URL",
          description:
            "Upload at /admin-tools/upload-image, then paste the URL here.",
        }),
        altText: fields.text({
          label: "Alt Text / Caption",
          description:
            'Shown on hover and to screen readers — describe the photo, e.g. "Thar delivery, Kukatpally showroom"',
        }),
        vehicleType: fields.select({
          label: "Vehicle Type",
          options: [
            { label: "Car", value: "Car Delivery" },
            { label: "Bike", value: "Bike Delivery" },
            { label: "Showroom Event", value: "Showroom Event" },
          ],
          defaultValue: "Car Delivery",
        }),
        gridClass: fields.select({
          label: "Grid Size",
          description:
            "Controls how big this photo appears in the bento layout — Small (1×1), Tall (1×2), Wide (2×1), Giant (2×2)",
          options: [
            { label: "Small", value: "grid-small" },
            { label: "Tall", value: "grid-tall" },
            { label: "Wide", value: "grid-wide" },
            { label: "Giant", value: "grid-giant" },
          ],
          defaultValue: "grid-small",
        }),
      },
    }),

    "portfolio-videos": collection({
      label: "Portfolio Videos",
      slugField: "internalName",
      path: "src/content/portfolio-videos/*",
      format: { data: "json" },
      schema: {
        internalName: fields.slug({
          name: {
            label: "Internal Name",
            description: "Used for the file slug only — not shown on the site.",
          },
        }),
        order: fields.integer({
          label: "Display Order",
          description: "Lower numbers appear first in the grid",
          defaultValue: 1,
        }),
        youtubeId: fields.text({
          label: "YouTube Video ID",
          description:
            'The ID from the video URL — e.g. the part after "v=" in youtube.com/watch?v=sW5GRxlAepQ. Case-sensitive, copy it exactly.',
        }),
        title: fields.text({ label: "Title" }),
        description: fields.text({ label: "Description", multiline: true }),
        publishedAt: fields.date({
          label: "Published Date",
          defaultValue: { kind: "today" },
        }),
        type: fields.select({
          label: "Type",
          options: [
            { label: "Car Delivery", value: "Car Delivery" },
            { label: "Bike Delivery", value: "Bike Delivery" },
          ],
          defaultValue: "Car Delivery",
        }),
        brand: fields.text({ label: "Brand (optional)" }),
        channelTitle: fields.text({
          label: "Channel Title",
          defaultValue: "Concept Photography Events",
        }),
      },
    }),

    packages: collection({
      label: "Pricing Packages",
      entryLayout: "content",
      slugField: "packageName",
      path: "src/content/packages/*",
      format: { data: "json" },
      schema: {
        packageName: fields.slug({
          name: { label: "Package Name (internal, used for the file slug)" },
        }),
        order: fields.integer({
          label: "Display Order",
          description: "Controls sort order and the 01 / 02 / 03 badge",
          defaultValue: 1,
        }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Car Delivery", value: "Car Delivery" },
            { label: "Bike Delivery", value: "Bike Delivery" },
          ],
          defaultValue: "Car Delivery",
        }),
        title: fields.text({
          label: "Package Title",
          description: 'e.g. "Photo + Video" or "Video Only"',
        }),
        price: fields.integer({
          label: "Price (INR)",
          description:
            "Numbers only, e.g. 6000 — ₹ and comma formatting are added automatically",
        }),
        image: fields.image({
          label: "Card Background Image",
          directory: "public/images/packages",
          publicPath: "/images/packages/",
        }),
        imageAlt: fields.text({ label: "Image Alt Text" }),
        features: fields.array(
          fields.object({
            icon: fields.select({
              label: "Icon",
              options: [
                { label: "Camera (Photography)", value: "camera" },
                { label: "Video Camera (Videography)", value: "video" },
                { label: "Film Reel (Video Editing)", value: "film" },
                { label: "Play Button (Edited Video)", value: "play" },
                { label: "Image Stack (RAW Photos)", value: "image" },
              ],
              defaultValue: "camera",
            }),
            label: fields.text({ label: "Feature Text" }),
          }),
          {
            label: "Features",
            itemLabel: (props) => props.fields.label.value || "New Feature",
          },
        ),
      },
    }),

    pageSeo: collection({
      label: "Page SEO",
      slugField: "internalName",
      path: "src/content/page-seo/*",
      format: { data: "json" },
      schema: {
        internalName: fields.slug({
          name: {
            label: "Internal Name (do not edit)",
            description:
              "Used for the filename only — the Page dropdown below is what actually matters.",
          },
        }),
        page: fields.select({
          label: "Page",
          description: "Which page these SEO tags apply to.",
          options: [
            { label: "Home", value: "home" },
            { label: "Portfolio Photos", value: "portfolio-photos" },
            { label: "Portfolio Videos", value: "portfolio-videos" },
            { label: "Blog Listing", value: "blog-index" },
          ],
          defaultValue: "home",
        }),
        seoTitle: fields.text({ label: "SEO Title" }),
        seoDescription: fields.text({
          label: "Meta Description",
          multiline: true,
        }),
        ogImage: fields.url({
          label: "Share Image URL (optional — falls back to site default)",
        }),
        noindex: fields.checkbox({
          label: "Hide this page from search engines (noindex)",
          defaultValue: false,
        }),
      },
    }),
  },
});
