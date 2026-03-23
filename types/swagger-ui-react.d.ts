declare module "swagger-ui-react" {
  import type { FC } from "react";

  type SwaggerUIProps = {
    url?: string;
    spec?: object;
    docExpansion?: "list" | "full" | "none";
    defaultModelsExpandDepth?: number;
    displayRequestDuration?: boolean;
  };

  const SwaggerUI: FC<SwaggerUIProps>;
  export default SwaggerUI;
}
