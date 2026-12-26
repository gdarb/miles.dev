/** @type {import('next').NextConfig} */
const nextConfig = {
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "Cross-Origin-Opener-Policy",
						value: "same-origin",
					},
					{
						key: "Cross-Origin-Resource-Policy",
						value: "same-origin",
					},
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "X-Frame-Options",
						value: "DENY",
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					{
						key: "Permissions-Policy",
						value: "accelerometer=(), bluetooth=(), camera=(), clipboard-read=(), display-capture=(), geolocation=(), gyroscope=(), hid=(), local-network=(), loopback-network=(), magnetometer=(), microphone=(), payment=(), serial=(), usb=()",
					},
					{
						key: "Report-To",
						value: `{"group":"default","max_age":31536000,"endpoints":[{"url":"https://gdarb.report-uri.com/a/d/g"}],"include_subdomains":true}`,
					},
					{
						key: "NEL",
						value: `{"report_to":"default","max_age":31536000,"include_subdomains":true}`,
					},
					{
						key: "Reporting-Endpoints",
						value: `default="https://gdarb.report-uri.com/a/d/g"`,
					},
				],
			},
		];
	},
};

export default nextConfig;
