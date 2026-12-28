-- CreateTable
CREATE TABLE "SocialPost" (
    "id" TEXT NOT NULL,
    "platform" TEXT NOT NULL DEFAULT 'FACEBOOK',
    "externalPostId" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "mediaUrl" TEXT,
    "permalinkUrl" TEXT,
    "publishedAt" TIMESTAMP(3) NOT NULL,
    "isPublishedOnSite" BOOLEAN NOT NULL DEFAULT true,
    "syncedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SocialPost_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SocialPost_externalPostId_key" ON "SocialPost"("externalPostId");

-- CreateIndex
CREATE INDEX "SocialPost_isPublishedOnSite_publishedAt_idx" ON "SocialPost"("isPublishedOnSite", "publishedAt");
