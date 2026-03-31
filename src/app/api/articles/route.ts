import { NextRequest, NextResponse } from "next/server";
import { getAllArticles, saveArticle, deleteArticle } from "@/lib/articles";
import { Article } from "@/lib/types";
import { slugify } from "@/lib/utils";

export async function GET() {
  const articles = getAllArticles();
  return NextResponse.json(articles);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const article: Article = {
    id: body.id || crypto.randomUUID(),
    title: body.title,
    slug: body.slug || slugify(body.title),
    excerpt: body.excerpt,
    content: body.content,
    category: body.category,
    author: body.author || "Indore Updates Team",
    image: body.image || "/images/placeholder.jpg",
    publishedAt: body.publishedAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tags: body.tags || [],
    featured: body.featured || false,
  };

  saveArticle(article);
  return NextResponse.json(article, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const deleted = deleteArticle(id);
  if (!deleted) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
