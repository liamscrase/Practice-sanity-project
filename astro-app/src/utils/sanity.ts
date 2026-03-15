import { sanityClient } from "sanity:client";
import type { PortableTextBlock } from "@portabletext/types";
import type { ImageAsset, Slug } from "@sanity/types";
import groq from "groq";

export async function getPosts(): Promise<Post[]> {
  return await sanityClient.fetch(
    groq`*[_type == "post" && defined(slug.current)] | order(_createdAt desc)`
  );
}

export async function getPost(slug: string): Promise<Post> {
  return await sanityClient.fetch(
    groq`*[_type == "post" && slug.current == $slug][0]`,
    {
      slug,
    }
  );
}

export interface Post {
  _type: "post";
  _createdAt: string;
  title?: string;
  slug: Slug;
  excerpt?: string;
  mainImage?: ImageAsset & { alt?: string };
  body: PortableTextBlock[];
}


export async function getRecipes(): Promise<Recipe[]> {
  return await sanityClient.fetch(
    groq`*[_type == "recipe" && defined(slug.current)] | order(_createdAt desc)`
  );
}

export async function getRecipe(slug: string): Promise<Recipe> {
  return await sanityClient.fetch(
    groq`*[_type == "recipe" && slug.current == $slug][0]`,
    {
      slug,
    }
  );
}

export interface Recipe {
  _type: "recipe";
  _createdAt: string;
  title?: string;
  slug: Slug;
  excerpt?: string;
  mainImage?: ImageAsset & { alt?: string };
  prepTime?: number;
  cookTime?: number;
  servings?: number;
  method: PortableTextBlock[];
}
