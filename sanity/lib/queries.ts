import { defineQuery } from "next-sanity";

export const CAREERS_QUERY =
  defineQuery(`*[_type == "job"] | order(duration.start desc) {
  ...,
  company ->,
  technologies[] ->
}`);

export const POSTS_QUERY = defineQuery(
  `*[_type == "post" && archived == $archived] | order(posted desc)`,
);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug && archived == $archived][0]{
    ...,
    content[]{
      ...,
      _type == "video" => {
        video {
          ...,
          asset->,
        }
      }
    }
  }
`);

export const PERSONAL_INFO_QUERY =
  defineQuery(`*[_type == "personalInfo" && _id == "personalInfo"][0] {
  ...,
  "resume": resume.asset->url 
}`);

export const HOME_PAGE_UPDATED_AT_QUERY = defineQuery(
  `*[_type in ["personalInfo", "job", "company", "technology"]]._updatedAt`,
);

export const RESUME_QUERY =
  defineQuery(`*[_type == "personalInfo" && _id == "personalInfo"][0] {
  "url": resume.asset->url,
  "filename": resume.asset->originalFilename
}`);
