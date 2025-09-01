-- CreateTable
CREATE TABLE "public"."Veiculos" (
    "id" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "marca" VARCHAR(20) NOT NULL,

    CONSTRAINT "Veiculos_pkey" PRIMARY KEY ("id")
);
