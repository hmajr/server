import path from "node:path"
import 'dotenv/config'
import { defineConfig } from 'prisma/config' 

export default defineConfig({
  schema: path.join("prisma", 'schema.prisma'),
  // Seed DB
  migrations:{
    path: path.join("prisma", "migrations"),
    seed: "tsx ./prisma/seed.ts",
  },
  

})
