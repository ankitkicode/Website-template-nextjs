// Server Component — reads ServiceSectionConfig + Services directly from DB
import dbConnect from "@/lib/db";
import Service, { ServiceSectionConfig } from "@/models/Service";
import { Services } from "./services";

export async function ServicesSection() {
    await dbConnect();

    const [rawServices, rawSectionConfig] = await Promise.all([
        Service.find({ isActive: true }).sort({ order: 1 }).lean(),
        ServiceSectionConfig.findOne().lean(),
    ]);

    // Serialize to plain objects (removes Mongoose ObjectIds)
    const services = JSON.parse(JSON.stringify(rawServices));

    // Use saved config or defaults
    const sectionConfig = rawSectionConfig
        ? JSON.parse(JSON.stringify(rawSectionConfig))
        : { variant: "v1", title: "", subtitle: "" };

    return (
        <Services
            services={services}
            variant={sectionConfig.variant || "v1"}
            title={sectionConfig.title || ""}
            subtitle={sectionConfig.subtitle || ""}
        />
    );
}
