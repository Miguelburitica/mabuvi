import type { APIRoute } from "astro";
import { renderSiteOgImage } from "@/utils/renderOgImage";

export const GET: APIRoute = () => renderSiteOgImage();
