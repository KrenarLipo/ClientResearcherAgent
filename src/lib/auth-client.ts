"use client";

import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        phone: { type: "string", required: true },
        businessAddress: { type: "string", required: true },
        businessCode: { type: "string", required: true },
        businessName: { type: "string", required: false },
        gender: { type: "string", required: false },
        personalAddress: { type: "string", required: false },
      },
    }),
  ],
});
