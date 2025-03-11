export const sendMetaEvent = async (eventName, email, phone) => {
    try {
        // Get user agent from browser
        const userAgent = navigator.userAgent;

        // Get user IP using an external API
        const ipResponse = await fetch("https://api64.ipify.org?format=json");
        const ipData = await ipResponse.json();
        const userIP = ipData.ip;

        // Prepare event data
        const eventData = {
            eventName,
            userData: {
                email,
                phone,
                userAgent,
                ip: userIP
            },
            customData: {
                value: 1000, // Example value
                currency: "INR"
            }
        };

        // Send event to backend
        const response = await fetch("https://admin.bestloans.co.in/admin/dashboard/meta-event", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(eventData),
        });

        const data = await response.json();
        console.log("✅ Meta Event Response:", data);
    } catch (error) {
        console.error("❌ Error sending event:", error);
    }
};
