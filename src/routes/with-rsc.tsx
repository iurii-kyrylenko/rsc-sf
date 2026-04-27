// src/routes/with-rsc.tsx

import { createFileRoute } from "@tanstack/react-router";
import { getCode } from "~/serverFunctions/getCode";

export const Route = createFileRoute("/with-rsc")({
    loader: async () => {
        const { Renderable } = await getCode();
        return { Code: Renderable };
    },
    component: RouteComponent,
});


function RouteComponent() {
    const { Code } = Route.useLoaderData();

    return (
        <div className="p-2">
            <h3>WITH RSC</h3>
            <>{Code}</>
        </div>
    );
}
