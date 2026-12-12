import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Checked at build time: the Download CV button turns on once the PDF is committed.
const cvAvailable = fs.existsSync(path.join(process.cwd(), "public", "Muneeb_Ul_Haq.pdf"));

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_CV_AVAILABLE: cvAvailable ? "1" : "" },
  poweredByHeader: false,
};

export default nextConfig;
