import { MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('he', 'en', 'fr');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('he', 'en', 'fr');
  CREATE TYPE "public"."enum__services_v_published_locale" AS ENUM('he', 'en', 'fr');
  CREATE TYPE "public"."enum__projects_v_published_locale" AS ENUM('he', 'en', 'fr');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('he', 'en', 'fr');
  CREATE TYPE "public"."enum__questionnaire_v_published_locale" AS ENUM('he', 'en', 'fr');
  CREATE TABLE "pages_blocks_hero_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_bubbles_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"grow_word" varchar,
  	"signature_text" varchar,
  	"proof_value" varchar,
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_manifesto_lines_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_manifesto_index_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_manifesto_locales" (
  	"question" varchar,
  	"approach" varchar,
  	"person_name" varchar,
  	"person_role" varchar,
  	"person_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_experience_points_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_proof_screens_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_locales" (
  	"intro_eyebrow" varchar,
  	"intro_heading" varchar,
  	"intro_text" varchar,
  	"experience_eyebrow" varchar,
  	"experience_label" varchar,
  	"experience_text" varchar,
  	"founder_eyebrow" varchar,
  	"founder_headline" varchar,
  	"founder_name" varchar,
  	"founder_role" varchar,
  	"founder_text" varchar,
  	"proof_eyebrow" varchar,
  	"proof_heading" varchar,
  	"proof_text" varchar,
  	"proof_link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"closing_heading" varchar,
  	"closing_text" varchar,
  	"closing_primary_label" varchar,
  	"closing_secondary_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_work_rail_locales" (
  	"heading" varchar DEFAULT 'עבודות',
  	"closing_title" varchar DEFAULT 'הפרויקט הבא יכול להיות שלכם',
  	"closing_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_service_stack_cards_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_service_stack_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו יודעים לעשות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_service_menu_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו מציעים.',
  	"intro" varchar,
  	"note" varchar DEFAULT 'המחיר הסופי נקבע בהתאם לאפיון, להיקף העבודה ולצרכים של הפרויקט.',
  	"proof_lead" varchar DEFAULT 'רוצים לראות איך זה נראה בפועל?',
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_statement_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_quote_rotator_locales" (
  	"label" varchar DEFAULT 'מילים של לקוחות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_project_stories_stories_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_project_stories_locales" (
  	"eyebrow" varchar DEFAULT 'BEHIND THE WORK',
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_capabilities_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_capabilities_locales" (
  	"statement" varchar DEFAULT 'אסטרטגיה. עיצוב. פיתוח.',
  	"note" varchar,
  	"closing" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_image_text_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_founder_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_founder_locales" (
  	"eyebrow" varchar DEFAULT 'האני מאמין שלי',
  	"quote" varchar,
  	"text" varchar,
  	"signature_text" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_device_showcase_bullets_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_device_showcase_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_device_showcase_locales" (
  	"badge" varchar DEFAULT 'מהמערכת האמיתית',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_services_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_pricing_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar DEFAULT 'לקבלת הצעה',
  	"note" varchar DEFAULT 'המחירים לפני מע״מ. ההיקף המדויק נקבע באפיון, ולוח הזמנים תלוי גם בקבלת התכנים מכם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_project_gallery_locales" (
  	"heading" varchar DEFAULT 'הפרויקטים שלנו.',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_projects_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_process_steps_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_process_steps_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"outro_question" varchar,
  	"outro_words" varchar,
  	"outro_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_logo_cloud_locales" (
  	"heading" varchar DEFAULT 'לקוחות שבחרו בנו',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_blog_teaser_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_start_project_types_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_start_faqs_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_start_locales" (
  	"heading" varchar DEFAULT 'בואו נדבר על הפרויקט שלכם.',
  	"intro" varchar,
  	"greeting" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL 👋',
  	"signoff" varchar DEFAULT 'אשמח שנדבר!',
  	"direct_message" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL ואשמח להתייעץ לגבי פרויקט.',
  	"faq_heading" varchar DEFAULT 'עוד כמה דברים שאולי רציתם לדעת.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"submit_label" varchar DEFAULT 'שלחו ונחזור אליכם',
  	"success_message" varchar DEFAULT 'תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_bubbles_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"grow_word" varchar,
  	"signature_text" varchar,
  	"proof_value" varchar,
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_manifesto_lines_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_manifesto_index_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_manifesto_locales" (
  	"question" varchar,
  	"approach" varchar,
  	"person_name" varchar,
  	"person_role" varchar,
  	"person_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_v_experience_points_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_v_proof_screens_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_v_locales" (
  	"intro_eyebrow" varchar,
  	"intro_heading" varchar,
  	"intro_text" varchar,
  	"experience_eyebrow" varchar,
  	"experience_label" varchar,
  	"experience_text" varchar,
  	"founder_eyebrow" varchar,
  	"founder_headline" varchar,
  	"founder_name" varchar,
  	"founder_role" varchar,
  	"founder_text" varchar,
  	"proof_eyebrow" varchar,
  	"proof_heading" varchar,
  	"proof_text" varchar,
  	"proof_link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"closing_heading" varchar,
  	"closing_text" varchar,
  	"closing_primary_label" varchar,
  	"closing_secondary_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_work_rail_locales" (
  	"heading" varchar DEFAULT 'עבודות',
  	"closing_title" varchar DEFAULT 'הפרויקט הבא יכול להיות שלכם',
  	"closing_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_service_stack_cards_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_service_stack_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו יודעים לעשות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_service_menu_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו מציעים.',
  	"intro" varchar,
  	"note" varchar DEFAULT 'המחיר הסופי נקבע בהתאם לאפיון, להיקף העבודה ולצרכים של הפרויקט.',
  	"proof_lead" varchar DEFAULT 'רוצים לראות איך זה נראה בפועל?',
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_statement_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quote_rotator_locales" (
  	"label" varchar DEFAULT 'מילים של לקוחות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_project_stories_stories_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_project_stories_locales" (
  	"eyebrow" varchar DEFAULT 'BEHIND THE WORK',
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_capabilities_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_capabilities_locales" (
  	"statement" varchar DEFAULT 'אסטרטגיה. עיצוב. פיתוח.',
  	"note" varchar,
  	"closing" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_image_text_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_founder_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_founder_locales" (
  	"eyebrow" varchar DEFAULT 'האני מאמין שלי',
  	"quote" varchar,
  	"text" varchar,
  	"signature_text" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_device_showcase_bullets_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_device_showcase_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_device_showcase_locales" (
  	"badge" varchar DEFAULT 'מהמערכת האמיתית',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_services_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar DEFAULT 'לקבלת הצעה',
  	"note" varchar DEFAULT 'המחירים לפני מע״מ. ההיקף המדויק נקבע באפיון, ולוח הזמנים תלוי גם בקבלת התכנים מכם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_feature_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_project_gallery_locales" (
  	"heading" varchar DEFAULT 'הפרויקטים שלנו.',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_projects_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_process_steps_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_process_steps_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"outro_question" varchar,
  	"outro_words" varchar,
  	"outro_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_logo_cloud_locales" (
  	"heading" varchar DEFAULT 'לקוחות שבחרו בנו',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_blog_teaser_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contact_start_project_types_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contact_start_faqs_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contact_start_locales" (
  	"heading" varchar DEFAULT 'בואו נדבר על הפרויקט שלכם.',
  	"intro" varchar,
  	"greeting" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL 👋',
  	"signoff" varchar DEFAULT 'אשמח שנדבר!',
  	"direct_message" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL ואשמח להתייעץ לגבי פרויקט.',
  	"faq_heading" varchar DEFAULT 'עוד כמה דברים שאולי רציתם לדעת.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"submit_label" varchar DEFAULT 'שלחו ונחזור אליכם',
  	"success_message" varchar DEFAULT 'תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "services_pricing_niches_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_pricing_process_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_pricing_included_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_menu_capabilities_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_features_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_hero_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_hero_bubbles_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"grow_word" varchar,
  	"signature_text" varchar,
  	"proof_value" varchar,
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_manifesto_lines_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_manifesto_index_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_manifesto_locales" (
  	"question" varchar,
  	"approach" varchar,
  	"person_name" varchar,
  	"person_role" varchar,
  	"person_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_work_rail_locales" (
  	"heading" varchar DEFAULT 'עבודות',
  	"closing_title" varchar DEFAULT 'הפרויקט הבא יכול להיות שלכם',
  	"closing_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_service_stack_cards_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_service_stack_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו יודעים לעשות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_service_menu_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו מציעים.',
  	"intro" varchar,
  	"note" varchar DEFAULT 'המחיר הסופי נקבע בהתאם לאפיון, להיקף העבודה ולצרכים של הפרויקט.',
  	"proof_lead" varchar DEFAULT 'רוצים לראות איך זה נראה בפועל?',
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_statement_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_quote_rotator_locales" (
  	"label" varchar DEFAULT 'מילים של לקוחות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_project_stories_stories_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_project_stories_locales" (
  	"eyebrow" varchar DEFAULT 'BEHIND THE WORK',
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_capabilities_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_capabilities_locales" (
  	"statement" varchar DEFAULT 'אסטרטגיה. עיצוב. פיתוח.',
  	"note" varchar,
  	"closing" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_image_text_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_founder_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_founder_locales" (
  	"eyebrow" varchar DEFAULT 'האני מאמין שלי',
  	"quote" varchar,
  	"text" varchar,
  	"signature_text" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_device_showcase_bullets_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_device_showcase_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_device_showcase_locales" (
  	"badge" varchar DEFAULT 'מהמערכת האמיתית',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_services_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_pricing_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar DEFAULT 'לקבלת הצעה',
  	"note" varchar DEFAULT 'המחירים לפני מע״מ. ההיקף המדויק נקבע באפיון, ולוח הזמנים תלוי גם בקבלת התכנים מכם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_feature_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_project_gallery_locales" (
  	"heading" varchar DEFAULT 'הפרויקטים שלנו.',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_projects_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_process_steps_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_process_steps_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"outro_question" varchar,
  	"outro_words" varchar,
  	"outro_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_logo_cloud_locales" (
  	"heading" varchar DEFAULT 'לקוחות שבחרו בנו',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_blog_teaser_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_contact_start_project_types_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_contact_start_faqs_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_contact_start_locales" (
  	"heading" varchar DEFAULT 'בואו נדבר על הפרויקט שלכם.',
  	"intro" varchar,
  	"greeting" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL 👋',
  	"signoff" varchar DEFAULT 'אשמח שנדבר!',
  	"direct_message" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL ואשמח להתייעץ לגבי פרויקט.',
  	"faq_heading" varchar DEFAULT 'עוד כמה דברים שאולי רציתם לדעת.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_contact_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"submit_label" varchar DEFAULT 'שלחו ונחזור אליכם',
  	"success_message" varchar DEFAULT 'תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"pricing_price_note" varchar DEFAULT 'לפני מע״מ',
  	"pricing_badge" varchar,
  	"pricing_purpose" varchar,
  	"pricing_ideal_for" varchar,
  	"menu_heading" varchar,
  	"menu_text" varchar,
  	"menu_cta_label" varchar,
  	"menu_contact_type" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_pricing_niches_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_pricing_process_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_pricing_included_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_menu_capabilities_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_features_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_hero_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_hero_bubbles_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"grow_word" varchar,
  	"signature_text" varchar,
  	"proof_value" varchar,
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_manifesto_lines_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_manifesto_index_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_manifesto_locales" (
  	"question" varchar,
  	"approach" varchar,
  	"person_name" varchar,
  	"person_role" varchar,
  	"person_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_work_rail_locales" (
  	"heading" varchar DEFAULT 'עבודות',
  	"closing_title" varchar DEFAULT 'הפרויקט הבא יכול להיות שלכם',
  	"closing_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_service_stack_cards_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_service_stack_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו יודעים לעשות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_service_menu_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו מציעים.',
  	"intro" varchar,
  	"note" varchar DEFAULT 'המחיר הסופי נקבע בהתאם לאפיון, להיקף העבודה ולצרכים של הפרויקט.',
  	"proof_lead" varchar DEFAULT 'רוצים לראות איך זה נראה בפועל?',
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_statement_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_quote_rotator_locales" (
  	"label" varchar DEFAULT 'מילים של לקוחות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_project_stories_stories_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_project_stories_locales" (
  	"eyebrow" varchar DEFAULT 'BEHIND THE WORK',
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_capabilities_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_capabilities_locales" (
  	"statement" varchar DEFAULT 'אסטרטגיה. עיצוב. פיתוח.',
  	"note" varchar,
  	"closing" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_image_text_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_founder_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_founder_locales" (
  	"eyebrow" varchar DEFAULT 'האני מאמין שלי',
  	"quote" varchar,
  	"text" varchar,
  	"signature_text" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_device_showcase_bullets_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_device_showcase_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_device_showcase_locales" (
  	"badge" varchar DEFAULT 'מהמערכת האמיתית',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_services_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_pricing_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar DEFAULT 'לקבלת הצעה',
  	"note" varchar DEFAULT 'המחירים לפני מע״מ. ההיקף המדויק נקבע באפיון, ולוח הזמנים תלוי גם בקבלת התכנים מכם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_feature_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_project_gallery_locales" (
  	"heading" varchar DEFAULT 'הפרויקטים שלנו.',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_projects_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_process_steps_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_process_steps_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"outro_question" varchar,
  	"outro_words" varchar,
  	"outro_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_logo_cloud_locales" (
  	"heading" varchar DEFAULT 'לקוחות שבחרו בנו',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_blog_teaser_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_contact_start_project_types_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_contact_start_faqs_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_contact_start_locales" (
  	"heading" varchar DEFAULT 'בואו נדבר על הפרויקט שלכם.',
  	"intro" varchar,
  	"greeting" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL 👋',
  	"signoff" varchar DEFAULT 'אשמח שנדבר!',
  	"direct_message" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL ואשמח להתייעץ לגבי פרויקט.',
  	"faq_heading" varchar DEFAULT 'עוד כמה דברים שאולי רציתם לדעת.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_contact_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"submit_label" varchar DEFAULT 'שלחו ונחזור אליכם',
  	"success_message" varchar DEFAULT 'תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_pricing_price_note" varchar DEFAULT 'לפני מע״מ',
  	"version_pricing_badge" varchar,
  	"version_pricing_purpose" varchar,
  	"version_pricing_ideal_for" varchar,
  	"version_menu_heading" varchar,
  	"version_menu_text" varchar,
  	"version_menu_cta_label" varchar,
  	"version_menu_contact_type" varchar,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_details_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_results_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero_bubbles_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"grow_word" varchar,
  	"signature_text" varchar,
  	"proof_value" varchar,
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_manifesto_lines_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_manifesto_index_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_manifesto_locales" (
  	"question" varchar,
  	"approach" varchar,
  	"person_name" varchar,
  	"person_role" varchar,
  	"person_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_work_rail_locales" (
  	"heading" varchar DEFAULT 'עבודות',
  	"closing_title" varchar DEFAULT 'הפרויקט הבא יכול להיות שלכם',
  	"closing_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_service_stack_cards_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_service_stack_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו יודעים לעשות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_service_menu_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו מציעים.',
  	"intro" varchar,
  	"note" varchar DEFAULT 'המחיר הסופי נקבע בהתאם לאפיון, להיקף העבודה ולצרכים של הפרויקט.',
  	"proof_lead" varchar DEFAULT 'רוצים לראות איך זה נראה בפועל?',
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_statement_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_quote_rotator_locales" (
  	"label" varchar DEFAULT 'מילים של לקוחות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_project_stories_stories_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_project_stories_locales" (
  	"eyebrow" varchar DEFAULT 'BEHIND THE WORK',
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_capabilities_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_capabilities_locales" (
  	"statement" varchar DEFAULT 'אסטרטגיה. עיצוב. פיתוח.',
  	"note" varchar,
  	"closing" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_image_text_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_founder_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_founder_locales" (
  	"eyebrow" varchar DEFAULT 'האני מאמין שלי',
  	"quote" varchar,
  	"text" varchar,
  	"signature_text" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_device_showcase_bullets_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_device_showcase_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_device_showcase_locales" (
  	"badge" varchar DEFAULT 'מהמערכת האמיתית',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_services_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_pricing_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar DEFAULT 'לקבלת הצעה',
  	"note" varchar DEFAULT 'המחירים לפני מע״מ. ההיקף המדויק נקבע באפיון, ולוח הזמנים תלוי גם בקבלת התכנים מכם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_feature_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_project_gallery_locales" (
  	"heading" varchar DEFAULT 'הפרויקטים שלנו.',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_projects_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_process_steps_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_process_steps_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"outro_question" varchar,
  	"outro_words" varchar,
  	"outro_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_logo_cloud_locales" (
  	"heading" varchar DEFAULT 'לקוחות שבחרו בנו',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_blog_teaser_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_contact_start_project_types_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_contact_start_faqs_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_contact_start_locales" (
  	"heading" varchar DEFAULT 'בואו נדבר על הפרויקט שלכם.',
  	"intro" varchar,
  	"greeting" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL 👋',
  	"signoff" varchar DEFAULT 'אשמח שנדבר!',
  	"direct_message" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL ואשמח להתייעץ לגבי פרויקט.',
  	"faq_heading" varchar DEFAULT 'עוד כמה דברים שאולי רציתם לדעת.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_contact_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"submit_label" varchar DEFAULT 'שלחו ונחזור אליכם',
  	"success_message" varchar DEFAULT 'תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_locales" (
  	"title" varchar,
  	"client" varchar,
  	"excerpt" varchar,
  	"need" varchar,
  	"answer" varchar,
  	"mobile_note" varchar,
  	"challenge" jsonb,
  	"solution" jsonb,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_details_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_results_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero_bubbles_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"grow_word" varchar,
  	"signature_text" varchar,
  	"proof_value" varchar,
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_manifesto_lines_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_manifesto_index_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_manifesto_locales" (
  	"question" varchar,
  	"approach" varchar,
  	"person_name" varchar,
  	"person_role" varchar,
  	"person_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_work_rail_locales" (
  	"heading" varchar DEFAULT 'עבודות',
  	"closing_title" varchar DEFAULT 'הפרויקט הבא יכול להיות שלכם',
  	"closing_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_service_stack_cards_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_service_stack_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו יודעים לעשות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_service_menu_locales" (
  	"heading" varchar DEFAULT 'מה אנחנו מציעים.',
  	"intro" varchar,
  	"note" varchar DEFAULT 'המחיר הסופי נקבע בהתאם לאפיון, להיקף העבודה ולצרכים של הפרויקט.',
  	"proof_lead" varchar DEFAULT 'רוצים לראות איך זה נראה בפועל?',
  	"proof_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_statement_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_quote_rotator_locales" (
  	"label" varchar DEFAULT 'מילים של לקוחות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_project_stories_stories_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'לסיפור הפרויקט המלא',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_project_stories_locales" (
  	"eyebrow" varchar DEFAULT 'BEHIND THE WORK',
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_capabilities_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_capabilities_locales" (
  	"statement" varchar DEFAULT 'אסטרטגיה. עיצוב. פיתוח.',
  	"note" varchar,
  	"closing" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_image_text_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_founder_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_founder_locales" (
  	"eyebrow" varchar DEFAULT 'האני מאמין שלי',
  	"quote" varchar,
  	"text" varchar,
  	"signature_text" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_device_showcase_bullets_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_device_showcase_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_device_showcase_locales" (
  	"badge" varchar DEFAULT 'מהמערכת האמיתית',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_services_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_pricing_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar DEFAULT 'לקבלת הצעה',
  	"note" varchar DEFAULT 'המחירים לפני מע״מ. ההיקף המדויק נקבע באפיון, ולוח הזמנים תלוי גם בקבלת התכנים מכם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_feature_grid_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_project_gallery_locales" (
  	"heading" varchar DEFAULT 'הפרויקטים שלנו.',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_projects_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_process_steps_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_process_steps_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"outro_question" varchar,
  	"outro_words" varchar,
  	"outro_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_logo_cloud_locales" (
  	"heading" varchar DEFAULT 'לקוחות שבחרו בנו',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_blog_teaser_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_cta_links_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_contact_start_project_types_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_contact_start_faqs_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_contact_start_locales" (
  	"heading" varchar DEFAULT 'בואו נדבר על הפרויקט שלכם.',
  	"intro" varchar,
  	"greeting" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL 👋',
  	"signoff" varchar DEFAULT 'אשמח שנדבר!',
  	"direct_message" varchar DEFAULT 'היי אהרן, הגעתי דרך האתר של REISS DIGITAL ואשמח להתייעץ לגבי פרויקט.',
  	"faq_heading" varchar DEFAULT 'עוד כמה דברים שאולי רציתם לדעת.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_contact_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"submit_label" varchar DEFAULT 'שלחו ונחזור אליכם',
  	"success_message" varchar DEFAULT 'תודה! קיבלנו את הפרטים ונחזור אליכם בהקדם.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_locales" (
  	"version_title" varchar,
  	"version_client" varchar,
  	"version_excerpt" varchar,
  	"version_need" varchar,
  	"version_answer" varchar,
  	"version_mobile_note" varchar,
  	"version_challenge" jsonb,
  	"version_solution" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "testimonials_locales" (
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"company" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "faqs_locales" (
  	"question" varchar NOT NULL,
  	"answer" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "clients_locales" (
  	"name" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "header_nav_items_children_locales" (
  	"link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header_nav_items_locales" (
  	"link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header_locales" (
  	"cta_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "footer_columns_links_locales" (
  	"link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_bottom_links_locales" (
  	"link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_locales" (
  	"about" varchar,
  	"copyright" varchar DEFAULT '© {year} REISS DIGITAL. כל הזכויות שמורות.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_locales" (
  	"tagline" varchar,
  	"contact_whatsapp_message" varchar DEFAULT 'היי, אשמח לשמוע פרטים על בניית אתר',
  	"contact_address" varchar,
  	"contact_hours" varchar,
  	"seo_title_template" varchar DEFAULT '%s | REISS DIGITAL',
  	"seo_default_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages" DROP CONSTRAINT "pages_meta_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk";
  
  ALTER TABLE "services" DROP CONSTRAINT "services_meta_image_id_media_id_fk";
  
  ALTER TABLE "_services_v" DROP CONSTRAINT "_services_v_version_meta_image_id_media_id_fk";
  
  ALTER TABLE "projects" DROP CONSTRAINT "projects_meta_image_id_media_id_fk";
  
  ALTER TABLE "_projects_v" DROP CONSTRAINT "_projects_v_version_meta_image_id_media_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_meta_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk";
  
  DROP INDEX "pages_meta_meta_image_idx";
  DROP INDEX "_pages_v_version_meta_version_meta_image_idx";
  DROP INDEX "services_meta_meta_image_idx";
  DROP INDEX "_services_v_version_meta_version_meta_image_idx";
  DROP INDEX "projects_meta_meta_image_idx";
  DROP INDEX "_projects_v_version_meta_version_meta_image_idx";
  DROP INDEX "posts_meta_meta_image_idx";
  DROP INDEX "_posts_v_version_meta_version_meta_image_idx";
  ALTER TABLE "_pages_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "published_locale" "enum__pages_v_published_locale";
  ALTER TABLE "_services_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_services_v" ADD COLUMN "published_locale" "enum__services_v_published_locale";
  ALTER TABLE "projects_texts" ADD COLUMN "locale" "_locales";
  ALTER TABLE "_projects_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_projects_v" ADD COLUMN "published_locale" "enum__projects_v_published_locale";
  ALTER TABLE "_projects_v_texts" ADD COLUMN "locale" "_locales";
  ALTER TABLE "_posts_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_posts_v" ADD COLUMN "published_locale" "enum__posts_v_published_locale";
  ALTER TABLE "_questionnaire_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_questionnaire_v" ADD COLUMN "published_locale" "enum__questionnaire_v_published_locale";
  ALTER TABLE "pages_blocks_hero_links_locales" ADD CONSTRAINT "pages_blocks_hero_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_bubbles_locales" ADD CONSTRAINT "pages_blocks_hero_bubbles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_bubbles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_highlights_locales" ADD CONSTRAINT "pages_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_locales" ADD CONSTRAINT "pages_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_manifesto_lines_locales" ADD CONSTRAINT "pages_blocks_manifesto_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_manifesto_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_manifesto_index_locales" ADD CONSTRAINT "pages_blocks_manifesto_index_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_manifesto_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_manifesto_locales" ADD CONSTRAINT "pages_blocks_manifesto_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_manifesto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_experience_points_locales" ADD CONSTRAINT "about_experience_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_experience_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_proof_screens_locales" ADD CONSTRAINT "about_proof_screens_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_proof_screens"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_locales" ADD CONSTRAINT "about_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_work_rail_locales" ADD CONSTRAINT "pages_blocks_work_rail_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_work_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_stack_cards_locales" ADD CONSTRAINT "pages_blocks_service_stack_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_stack_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_stack_locales" ADD CONSTRAINT "pages_blocks_service_stack_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_menu_locales" ADD CONSTRAINT "pages_blocks_service_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement_locales" ADD CONSTRAINT "pages_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote_rotator_locales" ADD CONSTRAINT "pages_blocks_quote_rotator_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quote_rotator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_project_stories_stories_locales" ADD CONSTRAINT "pages_blocks_project_stories_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_project_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_project_stories_locales" ADD CONSTRAINT "pages_blocks_project_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_project_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_capabilities_items_locales" ADD CONSTRAINT "pages_blocks_capabilities_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_capabilities_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_capabilities_locales" ADD CONSTRAINT "pages_blocks_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_locales" ADD CONSTRAINT "pages_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_links_locales" ADD CONSTRAINT "pages_blocks_image_text_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_text_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_locales" ADD CONSTRAINT "pages_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_founder_links_locales" ADD CONSTRAINT "pages_blocks_founder_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_founder_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_founder_locales" ADD CONSTRAINT "pages_blocks_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_device_showcase_bullets_locales" ADD CONSTRAINT "pages_blocks_device_showcase_bullets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_device_showcase_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_device_showcase_links_locales" ADD CONSTRAINT "pages_blocks_device_showcase_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_device_showcase_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_device_showcase_locales" ADD CONSTRAINT "pages_blocks_device_showcase_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_device_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_grid_locales" ADD CONSTRAINT "pages_blocks_services_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_locales" ADD CONSTRAINT "pages_blocks_pricing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_items_locales" ADD CONSTRAINT "pages_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_locales" ADD CONSTRAINT "pages_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_project_gallery_locales" ADD CONSTRAINT "pages_blocks_project_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_project_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_projects_grid_locales" ADD CONSTRAINT "pages_blocks_projects_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_projects_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_steps_steps_locales" ADD CONSTRAINT "pages_blocks_process_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_process_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_steps_locales" ADD CONSTRAINT "pages_blocks_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items_locales" ADD CONSTRAINT "pages_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_locales" ADD CONSTRAINT "pages_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_locales" ADD CONSTRAINT "pages_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_locales" ADD CONSTRAINT "pages_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_cloud_locales" ADD CONSTRAINT "pages_blocks_logo_cloud_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_blog_teaser_locales" ADD CONSTRAINT "pages_blocks_blog_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_blog_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_links_locales" ADD CONSTRAINT "pages_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_locales" ADD CONSTRAINT "pages_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_start_project_types_locales" ADD CONSTRAINT "pages_blocks_contact_start_project_types_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_start_project_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_start_faqs_locales" ADD CONSTRAINT "pages_blocks_contact_start_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_start_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_start_locales" ADD CONSTRAINT "pages_blocks_contact_start_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_start"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form_locales" ADD CONSTRAINT "pages_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_links_locales" ADD CONSTRAINT "_pages_v_blocks_hero_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_bubbles_locales" ADD CONSTRAINT "_pages_v_blocks_hero_bubbles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_bubbles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_highlights_locales" ADD CONSTRAINT "_pages_v_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD CONSTRAINT "_pages_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_manifesto_lines_locales" ADD CONSTRAINT "_pages_v_blocks_manifesto_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_manifesto_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_manifesto_index_locales" ADD CONSTRAINT "_pages_v_blocks_manifesto_index_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_manifesto_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_manifesto_locales" ADD CONSTRAINT "_pages_v_blocks_manifesto_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_manifesto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_experience_points_locales" ADD CONSTRAINT "_about_v_experience_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v_experience_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_proof_screens_locales" ADD CONSTRAINT "_about_v_proof_screens_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v_proof_screens"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_locales" ADD CONSTRAINT "_about_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_work_rail_locales" ADD CONSTRAINT "_pages_v_blocks_work_rail_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_work_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_stack_cards_locales" ADD CONSTRAINT "_pages_v_blocks_service_stack_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_stack_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_stack_locales" ADD CONSTRAINT "_pages_v_blocks_service_stack_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_menu_locales" ADD CONSTRAINT "_pages_v_blocks_service_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement_locales" ADD CONSTRAINT "_pages_v_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote_rotator_locales" ADD CONSTRAINT "_pages_v_blocks_quote_rotator_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quote_rotator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_project_stories_stories_locales" ADD CONSTRAINT "_pages_v_blocks_project_stories_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_project_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_project_stories_locales" ADD CONSTRAINT "_pages_v_blocks_project_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_project_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_capabilities_items_locales" ADD CONSTRAINT "_pages_v_blocks_capabilities_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_capabilities_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_capabilities_locales" ADD CONSTRAINT "_pages_v_blocks_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_locales" ADD CONSTRAINT "_pages_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_text_links_locales" ADD CONSTRAINT "_pages_v_blocks_image_text_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_text_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_text_locales" ADD CONSTRAINT "_pages_v_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_founder_links_locales" ADD CONSTRAINT "_pages_v_blocks_founder_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_founder_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_founder_locales" ADD CONSTRAINT "_pages_v_blocks_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_device_showcase_bullets_locales" ADD CONSTRAINT "_pages_v_blocks_device_showcase_bullets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_device_showcase_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_device_showcase_links_locales" ADD CONSTRAINT "_pages_v_blocks_device_showcase_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_device_showcase_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_device_showcase_locales" ADD CONSTRAINT "_pages_v_blocks_device_showcase_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_device_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_grid_locales" ADD CONSTRAINT "_pages_v_blocks_services_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_locales" ADD CONSTRAINT "_pages_v_blocks_pricing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_grid_items_locales" ADD CONSTRAINT "_pages_v_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_grid_locales" ADD CONSTRAINT "_pages_v_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_project_gallery_locales" ADD CONSTRAINT "_pages_v_blocks_project_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_project_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_projects_grid_locales" ADD CONSTRAINT "_pages_v_blocks_projects_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_projects_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_steps_steps_locales" ADD CONSTRAINT "_pages_v_blocks_process_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_process_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_steps_locales" ADD CONSTRAINT "_pages_v_blocks_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items_locales" ADD CONSTRAINT "_pages_v_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_locales" ADD CONSTRAINT "_pages_v_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_locales" ADD CONSTRAINT "_pages_v_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_locales" ADD CONSTRAINT "_pages_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_cloud_locales" ADD CONSTRAINT "_pages_v_blocks_logo_cloud_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_blog_teaser_locales" ADD CONSTRAINT "_pages_v_blocks_blog_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_blog_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_links_locales" ADD CONSTRAINT "_pages_v_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD CONSTRAINT "_pages_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_start_project_types_locales" ADD CONSTRAINT "_pages_v_blocks_contact_start_project_types_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_start_project_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_start_faqs_locales" ADD CONSTRAINT "_pages_v_blocks_contact_start_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_start_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_start_locales" ADD CONSTRAINT "_pages_v_blocks_contact_start_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_start"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form_locales" ADD CONSTRAINT "_pages_v_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_pricing_niches_locales" ADD CONSTRAINT "services_pricing_niches_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_pricing_niches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_pricing_process_locales" ADD CONSTRAINT "services_pricing_process_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_pricing_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_pricing_included_locales" ADD CONSTRAINT "services_pricing_included_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_pricing_included"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_menu_capabilities_locales" ADD CONSTRAINT "services_menu_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_menu_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_features_locales" ADD CONSTRAINT "services_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_links_locales" ADD CONSTRAINT "services_blocks_hero_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_bubbles_locales" ADD CONSTRAINT "services_blocks_hero_bubbles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_hero_bubbles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_highlights_locales" ADD CONSTRAINT "services_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero_locales" ADD CONSTRAINT "services_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_manifesto_lines_locales" ADD CONSTRAINT "services_blocks_manifesto_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_manifesto_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_manifesto_index_locales" ADD CONSTRAINT "services_blocks_manifesto_index_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_manifesto_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_manifesto_locales" ADD CONSTRAINT "services_blocks_manifesto_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_manifesto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_work_rail_locales" ADD CONSTRAINT "services_blocks_work_rail_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_work_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_service_stack_cards_locales" ADD CONSTRAINT "services_blocks_service_stack_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_service_stack_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_service_stack_locales" ADD CONSTRAINT "services_blocks_service_stack_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_service_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_service_menu_locales" ADD CONSTRAINT "services_blocks_service_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_service_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_statement_locales" ADD CONSTRAINT "services_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_quote_rotator_locales" ADD CONSTRAINT "services_blocks_quote_rotator_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_quote_rotator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_project_stories_stories_locales" ADD CONSTRAINT "services_blocks_project_stories_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_project_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_project_stories_locales" ADD CONSTRAINT "services_blocks_project_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_project_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_capabilities_items_locales" ADD CONSTRAINT "services_blocks_capabilities_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_capabilities_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_capabilities_locales" ADD CONSTRAINT "services_blocks_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_rich_text_locales" ADD CONSTRAINT "services_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_image_text_links_locales" ADD CONSTRAINT "services_blocks_image_text_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_image_text_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_image_text_locales" ADD CONSTRAINT "services_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_founder_links_locales" ADD CONSTRAINT "services_blocks_founder_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_founder_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_founder_locales" ADD CONSTRAINT "services_blocks_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_device_showcase_bullets_locales" ADD CONSTRAINT "services_blocks_device_showcase_bullets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_device_showcase_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_device_showcase_links_locales" ADD CONSTRAINT "services_blocks_device_showcase_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_device_showcase_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_device_showcase_locales" ADD CONSTRAINT "services_blocks_device_showcase_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_device_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_services_grid_locales" ADD CONSTRAINT "services_blocks_services_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_pricing_locales" ADD CONSTRAINT "services_blocks_pricing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_feature_grid_items_locales" ADD CONSTRAINT "services_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_feature_grid_locales" ADD CONSTRAINT "services_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_project_gallery_locales" ADD CONSTRAINT "services_blocks_project_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_project_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_projects_grid_locales" ADD CONSTRAINT "services_blocks_projects_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_projects_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_process_steps_steps_locales" ADD CONSTRAINT "services_blocks_process_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_process_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_process_steps_locales" ADD CONSTRAINT "services_blocks_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_stats_items_locales" ADD CONSTRAINT "services_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_stats_locales" ADD CONSTRAINT "services_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_testimonials_locales" ADD CONSTRAINT "services_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_faq_locales" ADD CONSTRAINT "services_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_logo_cloud_locales" ADD CONSTRAINT "services_blocks_logo_cloud_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_blog_teaser_locales" ADD CONSTRAINT "services_blocks_blog_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_blog_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta_links_locales" ADD CONSTRAINT "services_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta_locales" ADD CONSTRAINT "services_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_contact_start_project_types_locales" ADD CONSTRAINT "services_blocks_contact_start_project_types_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_contact_start_project_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_contact_start_faqs_locales" ADD CONSTRAINT "services_blocks_contact_start_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_contact_start_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_contact_start_locales" ADD CONSTRAINT "services_blocks_contact_start_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_contact_start"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_contact_form_locales" ADD CONSTRAINT "services_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_pricing_niches_locales" ADD CONSTRAINT "_services_v_version_pricing_niches_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_pricing_niches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_pricing_process_locales" ADD CONSTRAINT "_services_v_version_pricing_process_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_pricing_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_pricing_included_locales" ADD CONSTRAINT "_services_v_version_pricing_included_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_pricing_included"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_menu_capabilities_locales" ADD CONSTRAINT "_services_v_version_menu_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_menu_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_features_locales" ADD CONSTRAINT "_services_v_version_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_links_locales" ADD CONSTRAINT "_services_v_blocks_hero_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_bubbles_locales" ADD CONSTRAINT "_services_v_blocks_hero_bubbles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_hero_bubbles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_highlights_locales" ADD CONSTRAINT "_services_v_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero_locales" ADD CONSTRAINT "_services_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_manifesto_lines_locales" ADD CONSTRAINT "_services_v_blocks_manifesto_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_manifesto_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_manifesto_index_locales" ADD CONSTRAINT "_services_v_blocks_manifesto_index_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_manifesto_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_manifesto_locales" ADD CONSTRAINT "_services_v_blocks_manifesto_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_manifesto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_work_rail_locales" ADD CONSTRAINT "_services_v_blocks_work_rail_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_work_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_service_stack_cards_locales" ADD CONSTRAINT "_services_v_blocks_service_stack_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_service_stack_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_service_stack_locales" ADD CONSTRAINT "_services_v_blocks_service_stack_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_service_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_service_menu_locales" ADD CONSTRAINT "_services_v_blocks_service_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_service_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_statement_locales" ADD CONSTRAINT "_services_v_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_quote_rotator_locales" ADD CONSTRAINT "_services_v_blocks_quote_rotator_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_quote_rotator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_project_stories_stories_locales" ADD CONSTRAINT "_services_v_blocks_project_stories_stories_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_project_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_project_stories_locales" ADD CONSTRAINT "_services_v_blocks_project_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_project_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_capabilities_items_locales" ADD CONSTRAINT "_services_v_blocks_capabilities_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_capabilities_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_capabilities_locales" ADD CONSTRAINT "_services_v_blocks_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_rich_text_locales" ADD CONSTRAINT "_services_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_image_text_links_locales" ADD CONSTRAINT "_services_v_blocks_image_text_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_image_text_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_image_text_locales" ADD CONSTRAINT "_services_v_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_founder_links_locales" ADD CONSTRAINT "_services_v_blocks_founder_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_founder_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_founder_locales" ADD CONSTRAINT "_services_v_blocks_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_device_showcase_bullets_locales" ADD CONSTRAINT "_services_v_blocks_device_showcase_bullets_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_device_showcase_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_device_showcase_links_locales" ADD CONSTRAINT "_services_v_blocks_device_showcase_links_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_device_showcase_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_device_showcase_locales" ADD CONSTRAINT "_services_v_blocks_device_showcase_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_device_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_services_grid_locales" ADD CONSTRAINT "_services_v_blocks_services_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_pricing_locales" ADD CONSTRAINT "_services_v_blocks_pricing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_feature_grid_items_locales" ADD CONSTRAINT "_services_v_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_feature_grid_locales" ADD CONSTRAINT "_services_v_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_project_gallery_locales" ADD CONSTRAINT "_services_v_blocks_project_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_project_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_projects_grid_locales" ADD CONSTRAINT "_services_v_blocks_projects_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_projects_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process_steps_steps_locales" ADD CONSTRAINT "_services_v_blocks_process_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_process_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process_steps_locales" ADD CONSTRAINT "_services_v_blocks_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_stats_items_locales" ADD CONSTRAINT "_services_v_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_stats_locales" ADD CONSTRAINT "_services_v_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_testimonials_locales" ADD CONSTRAINT "_services_v_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_faq_locales" ADD CONSTRAINT "_services_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_logo_cloud_locales" ADD CONSTRAINT "_services_v_blocks_logo_cloud_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_blog_teaser_locales" ADD CONSTRAINT "_services_v_blocks_blog_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_blog_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta_links_locales" ADD CONSTRAINT "_services_v_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta_locales" ADD CONSTRAINT "_services_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_contact_start_project_types_locales" ADD CONSTRAINT "_services_v_blocks_contact_start_project_types_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_contact_start_project_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_contact_start_faqs_locales" ADD CONSTRAINT "_services_v_blocks_contact_start_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_contact_start_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_contact_start_locales" ADD CONSTRAINT "_services_v_blocks_contact_start_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_contact_start"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_contact_form_locales" ADD CONSTRAINT "_services_v_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_details_locales" ADD CONSTRAINT "projects_details_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_results_locales" ADD CONSTRAINT "projects_results_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero_links_locales" ADD CONSTRAINT "projects_blocks_hero_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero_bubbles_locales" ADD CONSTRAINT "projects_blocks_hero_bubbles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero_bubbles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero_highlights_locales" ADD CONSTRAINT "projects_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero_locales" ADD CONSTRAINT "projects_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_manifesto_lines_locales" ADD CONSTRAINT "projects_blocks_manifesto_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_manifesto_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_manifesto_index_locales" ADD CONSTRAINT "projects_blocks_manifesto_index_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_manifesto_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_manifesto_locales" ADD CONSTRAINT "projects_blocks_manifesto_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_manifesto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_work_rail_locales" ADD CONSTRAINT "projects_blocks_work_rail_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_work_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_service_stack_cards_locales" ADD CONSTRAINT "projects_blocks_service_stack_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_service_stack_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_service_stack_locales" ADD CONSTRAINT "projects_blocks_service_stack_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_service_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_service_menu_locales" ADD CONSTRAINT "projects_blocks_service_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_service_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_statement_locales" ADD CONSTRAINT "projects_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_quote_rotator_locales" ADD CONSTRAINT "projects_blocks_quote_rotator_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_quote_rotator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_project_stories_stories_locales" ADD CONSTRAINT "projects_blocks_project_stories_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_project_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_project_stories_locales" ADD CONSTRAINT "projects_blocks_project_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_project_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_capabilities_items_locales" ADD CONSTRAINT "projects_blocks_capabilities_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_capabilities_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_capabilities_locales" ADD CONSTRAINT "projects_blocks_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_rich_text_locales" ADD CONSTRAINT "projects_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_image_text_links_locales" ADD CONSTRAINT "projects_blocks_image_text_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_image_text_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_image_text_locales" ADD CONSTRAINT "projects_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_founder_links_locales" ADD CONSTRAINT "projects_blocks_founder_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_founder_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_founder_locales" ADD CONSTRAINT "projects_blocks_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_device_showcase_bullets_locales" ADD CONSTRAINT "projects_blocks_device_showcase_bullets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_device_showcase_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_device_showcase_links_locales" ADD CONSTRAINT "projects_blocks_device_showcase_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_device_showcase_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_device_showcase_locales" ADD CONSTRAINT "projects_blocks_device_showcase_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_device_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_services_grid_locales" ADD CONSTRAINT "projects_blocks_services_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_pricing_locales" ADD CONSTRAINT "projects_blocks_pricing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_feature_grid_items_locales" ADD CONSTRAINT "projects_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_feature_grid_locales" ADD CONSTRAINT "projects_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_project_gallery_locales" ADD CONSTRAINT "projects_blocks_project_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_project_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_projects_grid_locales" ADD CONSTRAINT "projects_blocks_projects_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_projects_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_process_steps_steps_locales" ADD CONSTRAINT "projects_blocks_process_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_process_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_process_steps_locales" ADD CONSTRAINT "projects_blocks_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_stats_items_locales" ADD CONSTRAINT "projects_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_stats_locales" ADD CONSTRAINT "projects_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_testimonials_locales" ADD CONSTRAINT "projects_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faq_locales" ADD CONSTRAINT "projects_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud_locales" ADD CONSTRAINT "projects_blocks_logo_cloud_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_blog_teaser_locales" ADD CONSTRAINT "projects_blocks_blog_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_blog_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta_links_locales" ADD CONSTRAINT "projects_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta_locales" ADD CONSTRAINT "projects_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_start_project_types_locales" ADD CONSTRAINT "projects_blocks_contact_start_project_types_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_contact_start_project_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_start_faqs_locales" ADD CONSTRAINT "projects_blocks_contact_start_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_contact_start_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_start_locales" ADD CONSTRAINT "projects_blocks_contact_start_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_contact_start"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_form_locales" ADD CONSTRAINT "projects_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_locales" ADD CONSTRAINT "projects_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_locales" ADD CONSTRAINT "projects_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_details_locales" ADD CONSTRAINT "_projects_v_version_details_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_results_locales" ADD CONSTRAINT "_projects_v_version_results_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero_links_locales" ADD CONSTRAINT "_projects_v_blocks_hero_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero_bubbles_locales" ADD CONSTRAINT "_projects_v_blocks_hero_bubbles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero_bubbles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero_highlights_locales" ADD CONSTRAINT "_projects_v_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero_locales" ADD CONSTRAINT "_projects_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_manifesto_lines_locales" ADD CONSTRAINT "_projects_v_blocks_manifesto_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_manifesto_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_manifesto_index_locales" ADD CONSTRAINT "_projects_v_blocks_manifesto_index_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_manifesto_index"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_manifesto_locales" ADD CONSTRAINT "_projects_v_blocks_manifesto_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_manifesto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_work_rail_locales" ADD CONSTRAINT "_projects_v_blocks_work_rail_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_work_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_service_stack_cards_locales" ADD CONSTRAINT "_projects_v_blocks_service_stack_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_service_stack_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_service_stack_locales" ADD CONSTRAINT "_projects_v_blocks_service_stack_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_service_stack"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_service_menu_locales" ADD CONSTRAINT "_projects_v_blocks_service_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_service_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_statement_locales" ADD CONSTRAINT "_projects_v_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_quote_rotator_locales" ADD CONSTRAINT "_projects_v_blocks_quote_rotator_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_quote_rotator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_project_stories_stories_locales" ADD CONSTRAINT "_projects_v_blocks_project_stories_stories_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_project_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_project_stories_locales" ADD CONSTRAINT "_projects_v_blocks_project_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_project_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_capabilities_items_locales" ADD CONSTRAINT "_projects_v_blocks_capabilities_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_capabilities_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_capabilities_locales" ADD CONSTRAINT "_projects_v_blocks_capabilities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_rich_text_locales" ADD CONSTRAINT "_projects_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_image_text_links_locales" ADD CONSTRAINT "_projects_v_blocks_image_text_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_image_text_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_image_text_locales" ADD CONSTRAINT "_projects_v_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_founder_links_locales" ADD CONSTRAINT "_projects_v_blocks_founder_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_founder_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_founder_locales" ADD CONSTRAINT "_projects_v_blocks_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_device_showcase_bullets_locales" ADD CONSTRAINT "_projects_v_blocks_device_showcase_bullets_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_device_showcase_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_device_showcase_links_locales" ADD CONSTRAINT "_projects_v_blocks_device_showcase_links_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_device_showcase_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_device_showcase_locales" ADD CONSTRAINT "_projects_v_blocks_device_showcase_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_device_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_services_grid_locales" ADD CONSTRAINT "_projects_v_blocks_services_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pricing_locales" ADD CONSTRAINT "_projects_v_blocks_pricing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_feature_grid_items_locales" ADD CONSTRAINT "_projects_v_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_feature_grid_locales" ADD CONSTRAINT "_projects_v_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_project_gallery_locales" ADD CONSTRAINT "_projects_v_blocks_project_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_project_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_projects_grid_locales" ADD CONSTRAINT "_projects_v_blocks_projects_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_projects_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_process_steps_steps_locales" ADD CONSTRAINT "_projects_v_blocks_process_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_process_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_process_steps_locales" ADD CONSTRAINT "_projects_v_blocks_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_stats_items_locales" ADD CONSTRAINT "_projects_v_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_stats_locales" ADD CONSTRAINT "_projects_v_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_testimonials_locales" ADD CONSTRAINT "_projects_v_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faq_locales" ADD CONSTRAINT "_projects_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud_locales" ADD CONSTRAINT "_projects_v_blocks_logo_cloud_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_blog_teaser_locales" ADD CONSTRAINT "_projects_v_blocks_blog_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_blog_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta_links_locales" ADD CONSTRAINT "_projects_v_blocks_cta_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_cta_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta_locales" ADD CONSTRAINT "_projects_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_start_project_types_locales" ADD CONSTRAINT "_projects_v_blocks_contact_start_project_types_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_contact_start_project_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_start_faqs_locales" ADD CONSTRAINT "_projects_v_blocks_contact_start_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_contact_start_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_start_locales" ADD CONSTRAINT "_projects_v_blocks_contact_start_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_contact_start"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_form_locales" ADD CONSTRAINT "_projects_v_blocks_contact_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_locales" ADD CONSTRAINT "testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_locales" ADD CONSTRAINT "faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clients_locales" ADD CONSTRAINT "clients_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children_locales" ADD CONSTRAINT "header_nav_items_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_locales" ADD CONSTRAINT "header_nav_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_locales" ADD CONSTRAINT "footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_bottom_links_locales" ADD CONSTRAINT "footer_bottom_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_bottom_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "pages_blocks_hero_links_locales_locale_parent_id_unique" ON "pages_blocks_hero_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_bubbles_locales_locale_parent_id_unique" ON "pages_blocks_hero_bubbles_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_highlights_locales_locale_parent_id_unique" ON "pages_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_locales_locale_parent_id_unique" ON "pages_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_manifesto_lines_locales_locale_parent_id_unique" ON "pages_blocks_manifesto_lines_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_manifesto_index_locales_locale_parent_id_unique" ON "pages_blocks_manifesto_index_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_manifesto_locales_locale_parent_id_unique" ON "pages_blocks_manifesto_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "about_experience_points_locales_locale_parent_id_unique" ON "about_experience_points_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "about_proof_screens_locales_locale_parent_id_unique" ON "about_proof_screens_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "about_locales_locale_parent_id_unique" ON "about_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_work_rail_locales_locale_parent_id_unique" ON "pages_blocks_work_rail_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_service_stack_cards_locales_locale_parent_id_un" ON "pages_blocks_service_stack_cards_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_service_stack_locales_locale_parent_id_unique" ON "pages_blocks_service_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_service_menu_locales_locale_parent_id_unique" ON "pages_blocks_service_menu_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_statement_locales_locale_parent_id_unique" ON "pages_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_quote_rotator_locales_locale_parent_id_unique" ON "pages_blocks_quote_rotator_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_project_stories_stories_locales_locale_parent_i" ON "pages_blocks_project_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_project_stories_locales_locale_parent_id_unique" ON "pages_blocks_project_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_capabilities_items_locales_locale_parent_id_uni" ON "pages_blocks_capabilities_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_capabilities_locales_locale_parent_id_unique" ON "pages_blocks_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_rich_text_locales_locale_parent_id_unique" ON "pages_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_image_text_links_locales_locale_parent_id_uniqu" ON "pages_blocks_image_text_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_image_text_locales_locale_parent_id_unique" ON "pages_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_founder_links_locales_locale_parent_id_unique" ON "pages_blocks_founder_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_founder_locales_locale_parent_id_unique" ON "pages_blocks_founder_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_device_showcase_bullets_locales_locale_parent_i" ON "pages_blocks_device_showcase_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_device_showcase_links_locales_locale_parent_id_" ON "pages_blocks_device_showcase_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_device_showcase_locales_locale_parent_id_unique" ON "pages_blocks_device_showcase_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_services_grid_locales_locale_parent_id_unique" ON "pages_blocks_services_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_pricing_locales_locale_parent_id_unique" ON "pages_blocks_pricing_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_feature_grid_items_locales_locale_parent_id_uni" ON "pages_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_feature_grid_locales_locale_parent_id_unique" ON "pages_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_project_gallery_locales_locale_parent_id_unique" ON "pages_blocks_project_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_projects_grid_locales_locale_parent_id_unique" ON "pages_blocks_projects_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_process_steps_steps_locales_locale_parent_id_un" ON "pages_blocks_process_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_process_steps_locales_locale_parent_id_unique" ON "pages_blocks_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_stats_items_locales_locale_parent_id_unique" ON "pages_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_stats_locales_locale_parent_id_unique" ON "pages_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_testimonials_locales_locale_parent_id_unique" ON "pages_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_faq_locales_locale_parent_id_unique" ON "pages_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_logo_cloud_locales_locale_parent_id_unique" ON "pages_blocks_logo_cloud_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_blog_teaser_locales_locale_parent_id_unique" ON "pages_blocks_blog_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_cta_links_locales_locale_parent_id_unique" ON "pages_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_cta_locales_locale_parent_id_unique" ON "pages_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_contact_start_project_types_locales_locale_pare" ON "pages_blocks_contact_start_project_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_contact_start_faqs_locales_locale_parent_id_uni" ON "pages_blocks_contact_start_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_contact_start_locales_locale_parent_id_unique" ON "pages_blocks_contact_start_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_contact_form_locales_locale_parent_id_unique" ON "pages_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_links_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_bubbles_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_bubbles_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_highlights_locales_locale_parent_id_uni" ON "_pages_v_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_manifesto_lines_locales_locale_parent_id_uni" ON "_pages_v_blocks_manifesto_lines_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_manifesto_index_locales_locale_parent_id_uni" ON "_pages_v_blocks_manifesto_index_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_manifesto_locales_locale_parent_id_unique" ON "_pages_v_blocks_manifesto_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_about_v_experience_points_locales_locale_parent_id_unique" ON "_about_v_experience_points_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_about_v_proof_screens_locales_locale_parent_id_unique" ON "_about_v_proof_screens_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_about_v_locales_locale_parent_id_unique" ON "_about_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_work_rail_locales_locale_parent_id_unique" ON "_pages_v_blocks_work_rail_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_service_stack_cards_locales_locale_parent_id" ON "_pages_v_blocks_service_stack_cards_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_service_stack_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_service_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_service_menu_locales_locale_parent_id_unique" ON "_pages_v_blocks_service_menu_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_statement_locales_locale_parent_id_unique" ON "_pages_v_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_quote_rotator_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_quote_rotator_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_project_stories_stories_locales_locale_paren" ON "_pages_v_blocks_project_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_project_stories_locales_locale_parent_id_uni" ON "_pages_v_blocks_project_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_capabilities_items_locales_locale_parent_id_" ON "_pages_v_blocks_capabilities_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_capabilities_locales_locale_parent_id_unique" ON "_pages_v_blocks_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_pages_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_image_text_links_locales_locale_parent_id_un" ON "_pages_v_blocks_image_text_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_image_text_locales_locale_parent_id_unique" ON "_pages_v_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_founder_links_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_founder_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_founder_locales_locale_parent_id_unique" ON "_pages_v_blocks_founder_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_device_showcase_bullets_locales_locale_paren" ON "_pages_v_blocks_device_showcase_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_device_showcase_links_locales_locale_parent_" ON "_pages_v_blocks_device_showcase_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_device_showcase_locales_locale_parent_id_uni" ON "_pages_v_blocks_device_showcase_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_services_grid_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_services_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_pricing_locales_locale_parent_id_unique" ON "_pages_v_blocks_pricing_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_feature_grid_items_locales_locale_parent_id_" ON "_pages_v_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_feature_grid_locales_locale_parent_id_unique" ON "_pages_v_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_project_gallery_locales_locale_parent_id_uni" ON "_pages_v_blocks_project_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_projects_grid_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_projects_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_process_steps_steps_locales_locale_parent_id" ON "_pages_v_blocks_process_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_process_steps_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_items_locales_locale_parent_id_unique" ON "_pages_v_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_locales_locale_parent_id_unique" ON "_pages_v_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_testimonials_locales_locale_parent_id_unique" ON "_pages_v_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_locales_locale_parent_id_unique" ON "_pages_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_logo_cloud_locales_locale_parent_id_unique" ON "_pages_v_blocks_logo_cloud_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_blog_teaser_locales_locale_parent_id_unique" ON "_pages_v_blocks_blog_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_links_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_start_project_types_locales_locale_p" ON "_pages_v_blocks_contact_start_project_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_start_faqs_locales_locale_parent_id_" ON "_pages_v_blocks_contact_start_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_start_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_contact_start_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_form_locales_locale_parent_id_unique" ON "_pages_v_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_pricing_niches_locales_locale_parent_id_unique" ON "services_pricing_niches_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_pricing_process_locales_locale_parent_id_unique" ON "services_pricing_process_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_pricing_included_locales_locale_parent_id_unique" ON "services_pricing_included_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_menu_capabilities_locales_locale_parent_id_unique" ON "services_menu_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_features_locales_locale_parent_id_unique" ON "services_features_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_hero_links_locales_locale_parent_id_unique" ON "services_blocks_hero_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_hero_bubbles_locales_locale_parent_id_unique" ON "services_blocks_hero_bubbles_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_hero_highlights_locales_locale_parent_id_uni" ON "services_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_hero_locales_locale_parent_id_unique" ON "services_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_manifesto_lines_locales_locale_parent_id_uni" ON "services_blocks_manifesto_lines_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_manifesto_index_locales_locale_parent_id_uni" ON "services_blocks_manifesto_index_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_manifesto_locales_locale_parent_id_unique" ON "services_blocks_manifesto_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_work_rail_locales_locale_parent_id_unique" ON "services_blocks_work_rail_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_service_stack_cards_locales_locale_parent_id" ON "services_blocks_service_stack_cards_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_service_stack_locales_locale_parent_id_uniqu" ON "services_blocks_service_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_service_menu_locales_locale_parent_id_unique" ON "services_blocks_service_menu_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_statement_locales_locale_parent_id_unique" ON "services_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_quote_rotator_locales_locale_parent_id_uniqu" ON "services_blocks_quote_rotator_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_project_stories_stories_locales_locale_paren" ON "services_blocks_project_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_project_stories_locales_locale_parent_id_uni" ON "services_blocks_project_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_capabilities_items_locales_locale_parent_id_" ON "services_blocks_capabilities_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_capabilities_locales_locale_parent_id_unique" ON "services_blocks_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_rich_text_locales_locale_parent_id_unique" ON "services_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_image_text_links_locales_locale_parent_id_un" ON "services_blocks_image_text_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_image_text_locales_locale_parent_id_unique" ON "services_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_founder_links_locales_locale_parent_id_uniqu" ON "services_blocks_founder_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_founder_locales_locale_parent_id_unique" ON "services_blocks_founder_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_device_showcase_bullets_locales_locale_paren" ON "services_blocks_device_showcase_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_device_showcase_links_locales_locale_parent_" ON "services_blocks_device_showcase_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_device_showcase_locales_locale_parent_id_uni" ON "services_blocks_device_showcase_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_services_grid_locales_locale_parent_id_uniqu" ON "services_blocks_services_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_pricing_locales_locale_parent_id_unique" ON "services_blocks_pricing_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_feature_grid_items_locales_locale_parent_id_" ON "services_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_feature_grid_locales_locale_parent_id_unique" ON "services_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_project_gallery_locales_locale_parent_id_uni" ON "services_blocks_project_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_projects_grid_locales_locale_parent_id_uniqu" ON "services_blocks_projects_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_process_steps_steps_locales_locale_parent_id" ON "services_blocks_process_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_process_steps_locales_locale_parent_id_uniqu" ON "services_blocks_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_stats_items_locales_locale_parent_id_unique" ON "services_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_stats_locales_locale_parent_id_unique" ON "services_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_testimonials_locales_locale_parent_id_unique" ON "services_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_faq_locales_locale_parent_id_unique" ON "services_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_logo_cloud_locales_locale_parent_id_unique" ON "services_blocks_logo_cloud_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_blog_teaser_locales_locale_parent_id_unique" ON "services_blocks_blog_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_cta_links_locales_locale_parent_id_unique" ON "services_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_cta_locales_locale_parent_id_unique" ON "services_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_contact_start_project_types_locales_locale_p" ON "services_blocks_contact_start_project_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_contact_start_faqs_locales_locale_parent_id_" ON "services_blocks_contact_start_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_contact_start_locales_locale_parent_id_uniqu" ON "services_blocks_contact_start_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "services_blocks_contact_form_locales_locale_parent_id_unique" ON "services_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_meta_meta_image_idx" ON "services_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_pricing_niches_locales_locale_parent_id_" ON "_services_v_version_pricing_niches_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_pricing_process_locales_locale_parent_id" ON "_services_v_version_pricing_process_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_pricing_included_locales_locale_parent_i" ON "_services_v_version_pricing_included_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_menu_capabilities_locales_locale_parent_" ON "_services_v_version_menu_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_features_locales_locale_parent_id_unique" ON "_services_v_version_features_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_hero_links_locales_locale_parent_id_uniqu" ON "_services_v_blocks_hero_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_hero_bubbles_locales_locale_parent_id_uni" ON "_services_v_blocks_hero_bubbles_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_hero_highlights_locales_locale_parent_id_" ON "_services_v_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_hero_locales_locale_parent_id_unique" ON "_services_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_manifesto_lines_locales_locale_parent_id_" ON "_services_v_blocks_manifesto_lines_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_manifesto_index_locales_locale_parent_id_" ON "_services_v_blocks_manifesto_index_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_manifesto_locales_locale_parent_id_unique" ON "_services_v_blocks_manifesto_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_work_rail_locales_locale_parent_id_unique" ON "_services_v_blocks_work_rail_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_service_stack_cards_locales_locale_parent" ON "_services_v_blocks_service_stack_cards_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_service_stack_locales_locale_parent_id_un" ON "_services_v_blocks_service_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_service_menu_locales_locale_parent_id_uni" ON "_services_v_blocks_service_menu_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_statement_locales_locale_parent_id_unique" ON "_services_v_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_quote_rotator_locales_locale_parent_id_un" ON "_services_v_blocks_quote_rotator_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_project_stories_stories_locales_locale_pa" ON "_services_v_blocks_project_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_project_stories_locales_locale_parent_id_" ON "_services_v_blocks_project_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_capabilities_items_locales_locale_parent_" ON "_services_v_blocks_capabilities_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_capabilities_locales_locale_parent_id_uni" ON "_services_v_blocks_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_services_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_image_text_links_locales_locale_parent_id" ON "_services_v_blocks_image_text_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_image_text_locales_locale_parent_id_uniqu" ON "_services_v_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_founder_links_locales_locale_parent_id_un" ON "_services_v_blocks_founder_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_founder_locales_locale_parent_id_unique" ON "_services_v_blocks_founder_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_device_showcase_bullets_locales_locale_pa" ON "_services_v_blocks_device_showcase_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_device_showcase_links_locales_locale_pare" ON "_services_v_blocks_device_showcase_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_device_showcase_locales_locale_parent_id_" ON "_services_v_blocks_device_showcase_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_services_grid_locales_locale_parent_id_un" ON "_services_v_blocks_services_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_pricing_locales_locale_parent_id_unique" ON "_services_v_blocks_pricing_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_feature_grid_items_locales_locale_parent_" ON "_services_v_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_feature_grid_locales_locale_parent_id_uni" ON "_services_v_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_project_gallery_locales_locale_parent_id_" ON "_services_v_blocks_project_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_projects_grid_locales_locale_parent_id_un" ON "_services_v_blocks_projects_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_process_steps_steps_locales_locale_parent" ON "_services_v_blocks_process_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_process_steps_locales_locale_parent_id_un" ON "_services_v_blocks_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_stats_items_locales_locale_parent_id_uniq" ON "_services_v_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_stats_locales_locale_parent_id_unique" ON "_services_v_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_testimonials_locales_locale_parent_id_uni" ON "_services_v_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_faq_locales_locale_parent_id_unique" ON "_services_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_logo_cloud_locales_locale_parent_id_uniqu" ON "_services_v_blocks_logo_cloud_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_blog_teaser_locales_locale_parent_id_uniq" ON "_services_v_blocks_blog_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_cta_links_locales_locale_parent_id_unique" ON "_services_v_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_cta_locales_locale_parent_id_unique" ON "_services_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_contact_start_project_types_locales_local" ON "_services_v_blocks_contact_start_project_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_contact_start_faqs_locales_locale_parent_" ON "_services_v_blocks_contact_start_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_contact_start_locales_locale_parent_id_un" ON "_services_v_blocks_contact_start_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_services_v_blocks_contact_form_locales_locale_parent_id_uni" ON "_services_v_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_version_meta_version_meta_image_idx" ON "_services_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_services_v_locales_locale_parent_id_unique" ON "_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_details_locales_locale_parent_id_unique" ON "projects_details_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_results_locales_locale_parent_id_unique" ON "projects_results_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_hero_links_locales_locale_parent_id_unique" ON "projects_blocks_hero_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_hero_bubbles_locales_locale_parent_id_unique" ON "projects_blocks_hero_bubbles_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_hero_highlights_locales_locale_parent_id_uni" ON "projects_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_hero_locales_locale_parent_id_unique" ON "projects_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_manifesto_lines_locales_locale_parent_id_uni" ON "projects_blocks_manifesto_lines_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_manifesto_index_locales_locale_parent_id_uni" ON "projects_blocks_manifesto_index_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_manifesto_locales_locale_parent_id_unique" ON "projects_blocks_manifesto_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_work_rail_locales_locale_parent_id_unique" ON "projects_blocks_work_rail_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_service_stack_cards_locales_locale_parent_id" ON "projects_blocks_service_stack_cards_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_service_stack_locales_locale_parent_id_uniqu" ON "projects_blocks_service_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_service_menu_locales_locale_parent_id_unique" ON "projects_blocks_service_menu_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_statement_locales_locale_parent_id_unique" ON "projects_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_quote_rotator_locales_locale_parent_id_uniqu" ON "projects_blocks_quote_rotator_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_project_stories_stories_locales_locale_paren" ON "projects_blocks_project_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_project_stories_locales_locale_parent_id_uni" ON "projects_blocks_project_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_capabilities_items_locales_locale_parent_id_" ON "projects_blocks_capabilities_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_capabilities_locales_locale_parent_id_unique" ON "projects_blocks_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_rich_text_locales_locale_parent_id_unique" ON "projects_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_image_text_links_locales_locale_parent_id_un" ON "projects_blocks_image_text_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_image_text_locales_locale_parent_id_unique" ON "projects_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_founder_links_locales_locale_parent_id_uniqu" ON "projects_blocks_founder_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_founder_locales_locale_parent_id_unique" ON "projects_blocks_founder_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_device_showcase_bullets_locales_locale_paren" ON "projects_blocks_device_showcase_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_device_showcase_links_locales_locale_parent_" ON "projects_blocks_device_showcase_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_device_showcase_locales_locale_parent_id_uni" ON "projects_blocks_device_showcase_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_services_grid_locales_locale_parent_id_uniqu" ON "projects_blocks_services_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_pricing_locales_locale_parent_id_unique" ON "projects_blocks_pricing_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_feature_grid_items_locales_locale_parent_id_" ON "projects_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_feature_grid_locales_locale_parent_id_unique" ON "projects_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_project_gallery_locales_locale_parent_id_uni" ON "projects_blocks_project_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_projects_grid_locales_locale_parent_id_uniqu" ON "projects_blocks_projects_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_process_steps_steps_locales_locale_parent_id" ON "projects_blocks_process_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_process_steps_locales_locale_parent_id_uniqu" ON "projects_blocks_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_stats_items_locales_locale_parent_id_unique" ON "projects_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_stats_locales_locale_parent_id_unique" ON "projects_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_testimonials_locales_locale_parent_id_unique" ON "projects_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_faq_locales_locale_parent_id_unique" ON "projects_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_logo_cloud_locales_locale_parent_id_unique" ON "projects_blocks_logo_cloud_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_blog_teaser_locales_locale_parent_id_unique" ON "projects_blocks_blog_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_cta_links_locales_locale_parent_id_unique" ON "projects_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_cta_locales_locale_parent_id_unique" ON "projects_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_contact_start_project_types_locales_locale_p" ON "projects_blocks_contact_start_project_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_contact_start_faqs_locales_locale_parent_id_" ON "projects_blocks_contact_start_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_contact_start_locales_locale_parent_id_uniqu" ON "projects_blocks_contact_start_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_contact_form_locales_locale_parent_id_unique" ON "projects_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_meta_meta_image_idx" ON "projects_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "projects_locales_locale_parent_id_unique" ON "projects_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_details_locales_locale_parent_id_unique" ON "_projects_v_version_details_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_results_locales_locale_parent_id_unique" ON "_projects_v_version_results_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero_links_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_hero_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero_bubbles_locales_locale_parent_id_uni" ON "_projects_v_blocks_hero_bubbles_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero_highlights_locales_locale_parent_id_" ON "_projects_v_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero_locales_locale_parent_id_unique" ON "_projects_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_manifesto_lines_locales_locale_parent_id_" ON "_projects_v_blocks_manifesto_lines_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_manifesto_index_locales_locale_parent_id_" ON "_projects_v_blocks_manifesto_index_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_manifesto_locales_locale_parent_id_unique" ON "_projects_v_blocks_manifesto_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_work_rail_locales_locale_parent_id_unique" ON "_projects_v_blocks_work_rail_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_service_stack_cards_locales_locale_parent" ON "_projects_v_blocks_service_stack_cards_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_service_stack_locales_locale_parent_id_un" ON "_projects_v_blocks_service_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_service_menu_locales_locale_parent_id_uni" ON "_projects_v_blocks_service_menu_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_statement_locales_locale_parent_id_unique" ON "_projects_v_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_quote_rotator_locales_locale_parent_id_un" ON "_projects_v_blocks_quote_rotator_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_project_stories_stories_locales_locale_pa" ON "_projects_v_blocks_project_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_project_stories_locales_locale_parent_id_" ON "_projects_v_blocks_project_stories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_capabilities_items_locales_locale_parent_" ON "_projects_v_blocks_capabilities_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_capabilities_locales_locale_parent_id_uni" ON "_projects_v_blocks_capabilities_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_projects_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_image_text_links_locales_locale_parent_id" ON "_projects_v_blocks_image_text_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_image_text_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_founder_links_locales_locale_parent_id_un" ON "_projects_v_blocks_founder_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_founder_locales_locale_parent_id_unique" ON "_projects_v_blocks_founder_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_device_showcase_bullets_locales_locale_pa" ON "_projects_v_blocks_device_showcase_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_device_showcase_links_locales_locale_pare" ON "_projects_v_blocks_device_showcase_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_device_showcase_locales_locale_parent_id_" ON "_projects_v_blocks_device_showcase_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_services_grid_locales_locale_parent_id_un" ON "_projects_v_blocks_services_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_pricing_locales_locale_parent_id_unique" ON "_projects_v_blocks_pricing_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_feature_grid_items_locales_locale_parent_" ON "_projects_v_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_feature_grid_locales_locale_parent_id_uni" ON "_projects_v_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_project_gallery_locales_locale_parent_id_" ON "_projects_v_blocks_project_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_projects_grid_locales_locale_parent_id_un" ON "_projects_v_blocks_projects_grid_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_process_steps_steps_locales_locale_parent" ON "_projects_v_blocks_process_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_process_steps_locales_locale_parent_id_un" ON "_projects_v_blocks_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_stats_items_locales_locale_parent_id_uniq" ON "_projects_v_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_stats_locales_locale_parent_id_unique" ON "_projects_v_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_testimonials_locales_locale_parent_id_uni" ON "_projects_v_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_faq_locales_locale_parent_id_unique" ON "_projects_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_logo_cloud_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_logo_cloud_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_blog_teaser_locales_locale_parent_id_uniq" ON "_projects_v_blocks_blog_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_cta_links_locales_locale_parent_id_unique" ON "_projects_v_blocks_cta_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_cta_locales_locale_parent_id_unique" ON "_projects_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_contact_start_project_types_locales_local" ON "_projects_v_blocks_contact_start_project_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_contact_start_faqs_locales_locale_parent_" ON "_projects_v_blocks_contact_start_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_contact_start_locales_locale_parent_id_un" ON "_projects_v_blocks_contact_start_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_contact_form_locales_locale_parent_id_uni" ON "_projects_v_blocks_contact_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_version_meta_version_meta_image_idx" ON "_projects_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_id_unique" ON "_projects_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "testimonials_locales_locale_parent_id_unique" ON "testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "faqs_locales_locale_parent_id_unique" ON "faqs_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "clients_locales_locale_parent_id_unique" ON "clients_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "header_nav_items_children_locales_locale_parent_id_unique" ON "header_nav_items_children_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "header_nav_items_locales_locale_parent_id_unique" ON "header_nav_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "header_locales_locale_parent_id_unique" ON "header_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "footer_columns_locales_locale_parent_id_unique" ON "footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "footer_bottom_links_locales_locale_parent_id_unique" ON "footer_bottom_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_services_v_snapshot_idx" ON "_services_v" USING btree ("snapshot");
  CREATE INDEX "_services_v_published_locale_idx" ON "_services_v" USING btree ("published_locale");
  CREATE INDEX "projects_texts_locale_parent" ON "projects_texts" USING btree ("locale","parent_id");
  CREATE INDEX "_projects_v_snapshot_idx" ON "_projects_v" USING btree ("snapshot");
  CREATE INDEX "_projects_v_published_locale_idx" ON "_projects_v" USING btree ("published_locale");
  CREATE INDEX "_projects_v_texts_locale_parent" ON "_projects_v_texts" USING btree ("locale","parent_id");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_questionnaire_v_snapshot_idx" ON "_questionnaire_v" USING btree ("snapshot");
  CREATE INDEX "_questionnaire_v_published_locale_idx" ON "_questionnaire_v" USING btree ("published_locale");

  -- The existing text is the Hebrew version: copy it before its old columns go.
  INSERT INTO "pages_blocks_hero_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "pages_blocks_hero_links";
  INSERT INTO "pages_blocks_hero_bubbles_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "pages_blocks_hero_bubbles";
  INSERT INTO "pages_blocks_hero_highlights_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "pages_blocks_hero_highlights";
  INSERT INTO "pages_blocks_hero_locales" ("eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", 'he', "id" FROM "pages_blocks_hero";
  INSERT INTO "pages_blocks_manifesto_lines_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "pages_blocks_manifesto_lines";
  INSERT INTO "pages_blocks_manifesto_index_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "pages_blocks_manifesto_index";
  INSERT INTO "pages_blocks_manifesto_locales" ("question", "approach", "person_name", "person_role", "person_text", "_locale", "_parent_id") SELECT "question", "approach", "person_name", "person_role", "person_text", 'he', "id" FROM "pages_blocks_manifesto";
  INSERT INTO "about_experience_points_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "about_experience_points";
  INSERT INTO "about_proof_screens_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "about_proof_screens";
  INSERT INTO "about_locales" ("intro_eyebrow", "intro_heading", "intro_text", "experience_eyebrow", "experience_label", "experience_text", "founder_eyebrow", "founder_headline", "founder_name", "founder_role", "founder_text", "proof_eyebrow", "proof_heading", "proof_text", "proof_link_label", "closing_heading", "closing_text", "closing_primary_label", "closing_secondary_label", "_locale", "_parent_id") SELECT "intro_eyebrow", "intro_heading", "intro_text", "experience_eyebrow", "experience_label", "experience_text", "founder_eyebrow", "founder_headline", "founder_name", "founder_role", "founder_text", "proof_eyebrow", "proof_heading", "proof_text", "proof_link_label", "closing_heading", "closing_text", "closing_primary_label", "closing_secondary_label", 'he', "id" FROM "about";
  INSERT INTO "pages_blocks_work_rail_locales" ("heading", "closing_title", "closing_link_label", "_locale", "_parent_id") SELECT "heading", "closing_title", "closing_link_label", 'he', "id" FROM "pages_blocks_work_rail";
  INSERT INTO "pages_blocks_service_stack_cards_locales" ("label", "title", "description", "link_label", "_locale", "_parent_id") SELECT "label", "title", "description", "link_label", 'he', "id" FROM "pages_blocks_service_stack_cards";
  INSERT INTO "pages_blocks_service_stack_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "pages_blocks_service_stack";
  INSERT INTO "pages_blocks_service_menu_locales" ("heading", "intro", "note", "proof_lead", "proof_label", "_locale", "_parent_id") SELECT "heading", "intro", "note", "proof_lead", "proof_label", 'he', "id" FROM "pages_blocks_service_menu";
  INSERT INTO "pages_blocks_statement_locales" ("heading", "text", "cta_label", "cta_note", "_locale", "_parent_id") SELECT "heading", "text", "cta_label", "cta_note", 'he', "id" FROM "pages_blocks_statement";
  INSERT INTO "pages_blocks_quote_rotator_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "pages_blocks_quote_rotator";
  INSERT INTO "pages_blocks_project_stories_stories_locales" ("label", "headline", "text", "link_label", "_locale", "_parent_id") SELECT "label", "headline", "text", "link_label", 'he', "id" FROM "pages_blocks_project_stories_stories";
  INSERT INTO "pages_blocks_project_stories_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "pages_blocks_project_stories";
  INSERT INTO "pages_blocks_capabilities_items_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "pages_blocks_capabilities_items";
  INSERT INTO "pages_blocks_capabilities_locales" ("statement", "note", "closing", "link_label", "_locale", "_parent_id") SELECT "statement", "note", "closing", "link_label", 'he', "id" FROM "pages_blocks_capabilities";
  INSERT INTO "pages_blocks_rich_text_locales" ("content", "_locale", "_parent_id") SELECT "content", 'he', "id" FROM "pages_blocks_rich_text";
  INSERT INTO "pages_blocks_image_text_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "pages_blocks_image_text_links";
  INSERT INTO "pages_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'he', "id" FROM "pages_blocks_image_text";
  INSERT INTO "pages_blocks_founder_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "pages_blocks_founder_links";
  INSERT INTO "pages_blocks_founder_locales" ("eyebrow", "quote", "text", "signature_text", "name", "role", "_locale", "_parent_id") SELECT "eyebrow", "quote", "text", "signature_text", "name", "role", 'he', "id" FROM "pages_blocks_founder";
  INSERT INTO "pages_blocks_device_showcase_bullets_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "pages_blocks_device_showcase_bullets";
  INSERT INTO "pages_blocks_device_showcase_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "pages_blocks_device_showcase_links";
  INSERT INTO "pages_blocks_device_showcase_locales" ("badge", "eyebrow", "heading", "text", "_locale", "_parent_id") SELECT "badge", "eyebrow", "heading", "text", 'he', "id" FROM "pages_blocks_device_showcase";
  INSERT INTO "pages_blocks_services_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "pages_blocks_services_grid";
  INSERT INTO "pages_blocks_pricing_locales" ("eyebrow", "heading", "intro", "cta_label", "note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "cta_label", "note", 'he', "id" FROM "pages_blocks_pricing";
  INSERT INTO "pages_blocks_feature_grid_items_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "pages_blocks_feature_grid_items";
  INSERT INTO "pages_blocks_feature_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "pages_blocks_feature_grid";
  INSERT INTO "pages_blocks_project_gallery_locales" ("heading", "intro", "_locale", "_parent_id") SELECT "heading", "intro", 'he', "id" FROM "pages_blocks_project_gallery";
  INSERT INTO "pages_blocks_projects_grid_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "pages_blocks_projects_grid";
  INSERT INTO "pages_blocks_process_steps_steps_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "pages_blocks_process_steps_steps";
  INSERT INTO "pages_blocks_process_steps_locales" ("eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", 'he', "id" FROM "pages_blocks_process_steps";
  INSERT INTO "pages_blocks_stats_items_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "pages_blocks_stats_items";
  INSERT INTO "pages_blocks_stats_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "pages_blocks_stats";
  INSERT INTO "pages_blocks_testimonials_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "pages_blocks_testimonials";
  INSERT INTO "pages_blocks_faq_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "pages_blocks_faq";
  INSERT INTO "pages_blocks_logo_cloud_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "pages_blocks_logo_cloud";
  INSERT INTO "pages_blocks_blog_teaser_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "pages_blocks_blog_teaser";
  INSERT INTO "pages_blocks_cta_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "pages_blocks_cta_links";
  INSERT INTO "pages_blocks_cta_locales" ("heading", "text", "_locale", "_parent_id") SELECT "heading", "text", 'he', "id" FROM "pages_blocks_cta";
  INSERT INTO "pages_blocks_contact_start_project_types_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "pages_blocks_contact_start_project_types";
  INSERT INTO "pages_blocks_contact_start_faqs_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'he', "id" FROM "pages_blocks_contact_start_faqs";
  INSERT INTO "pages_blocks_contact_start_locales" ("heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", "_locale", "_parent_id") SELECT "heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", 'he', "id" FROM "pages_blocks_contact_start";
  INSERT INTO "pages_blocks_contact_form_locales" ("eyebrow", "heading", "intro", "submit_label", "success_message", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "submit_label", "success_message", 'he', "id" FROM "pages_blocks_contact_form";
  INSERT INTO "pages_locales" ("title", "meta_title", "meta_image_id", "meta_description", "_locale", "_parent_id") SELECT "title", "meta_title", "meta_image_id", "meta_description", 'he', "id" FROM "pages";
  INSERT INTO "_pages_v_blocks_hero_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_pages_v_blocks_hero_links";
  INSERT INTO "_pages_v_blocks_hero_bubbles_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_pages_v_blocks_hero_bubbles";
  INSERT INTO "_pages_v_blocks_hero_highlights_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_pages_v_blocks_hero_highlights";
  INSERT INTO "_pages_v_blocks_hero_locales" ("eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", 'he', "id" FROM "_pages_v_blocks_hero";
  INSERT INTO "_pages_v_blocks_manifesto_lines_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_pages_v_blocks_manifesto_lines";
  INSERT INTO "_pages_v_blocks_manifesto_index_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_pages_v_blocks_manifesto_index";
  INSERT INTO "_pages_v_blocks_manifesto_locales" ("question", "approach", "person_name", "person_role", "person_text", "_locale", "_parent_id") SELECT "question", "approach", "person_name", "person_role", "person_text", 'he', "id" FROM "_pages_v_blocks_manifesto";
  INSERT INTO "_about_v_experience_points_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_about_v_experience_points";
  INSERT INTO "_about_v_proof_screens_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "_about_v_proof_screens";
  INSERT INTO "_about_v_locales" ("intro_eyebrow", "intro_heading", "intro_text", "experience_eyebrow", "experience_label", "experience_text", "founder_eyebrow", "founder_headline", "founder_name", "founder_role", "founder_text", "proof_eyebrow", "proof_heading", "proof_text", "proof_link_label", "closing_heading", "closing_text", "closing_primary_label", "closing_secondary_label", "_locale", "_parent_id") SELECT "intro_eyebrow", "intro_heading", "intro_text", "experience_eyebrow", "experience_label", "experience_text", "founder_eyebrow", "founder_headline", "founder_name", "founder_role", "founder_text", "proof_eyebrow", "proof_heading", "proof_text", "proof_link_label", "closing_heading", "closing_text", "closing_primary_label", "closing_secondary_label", 'he', "id" FROM "_about_v";
  INSERT INTO "_pages_v_blocks_work_rail_locales" ("heading", "closing_title", "closing_link_label", "_locale", "_parent_id") SELECT "heading", "closing_title", "closing_link_label", 'he', "id" FROM "_pages_v_blocks_work_rail";
  INSERT INTO "_pages_v_blocks_service_stack_cards_locales" ("label", "title", "description", "link_label", "_locale", "_parent_id") SELECT "label", "title", "description", "link_label", 'he', "id" FROM "_pages_v_blocks_service_stack_cards";
  INSERT INTO "_pages_v_blocks_service_stack_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "_pages_v_blocks_service_stack";
  INSERT INTO "_pages_v_blocks_service_menu_locales" ("heading", "intro", "note", "proof_lead", "proof_label", "_locale", "_parent_id") SELECT "heading", "intro", "note", "proof_lead", "proof_label", 'he', "id" FROM "_pages_v_blocks_service_menu";
  INSERT INTO "_pages_v_blocks_statement_locales" ("heading", "text", "cta_label", "cta_note", "_locale", "_parent_id") SELECT "heading", "text", "cta_label", "cta_note", 'he', "id" FROM "_pages_v_blocks_statement";
  INSERT INTO "_pages_v_blocks_quote_rotator_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "_pages_v_blocks_quote_rotator";
  INSERT INTO "_pages_v_blocks_project_stories_stories_locales" ("label", "headline", "text", "link_label", "_locale", "_parent_id") SELECT "label", "headline", "text", "link_label", 'he', "id" FROM "_pages_v_blocks_project_stories_stories";
  INSERT INTO "_pages_v_blocks_project_stories_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_pages_v_blocks_project_stories";
  INSERT INTO "_pages_v_blocks_capabilities_items_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_pages_v_blocks_capabilities_items";
  INSERT INTO "_pages_v_blocks_capabilities_locales" ("statement", "note", "closing", "link_label", "_locale", "_parent_id") SELECT "statement", "note", "closing", "link_label", 'he', "id" FROM "_pages_v_blocks_capabilities";
  INSERT INTO "_pages_v_blocks_rich_text_locales" ("content", "_locale", "_parent_id") SELECT "content", 'he', "id" FROM "_pages_v_blocks_rich_text";
  INSERT INTO "_pages_v_blocks_image_text_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_pages_v_blocks_image_text_links";
  INSERT INTO "_pages_v_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'he', "id" FROM "_pages_v_blocks_image_text";
  INSERT INTO "_pages_v_blocks_founder_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_pages_v_blocks_founder_links";
  INSERT INTO "_pages_v_blocks_founder_locales" ("eyebrow", "quote", "text", "signature_text", "name", "role", "_locale", "_parent_id") SELECT "eyebrow", "quote", "text", "signature_text", "name", "role", 'he', "id" FROM "_pages_v_blocks_founder";
  INSERT INTO "_pages_v_blocks_device_showcase_bullets_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_pages_v_blocks_device_showcase_bullets";
  INSERT INTO "_pages_v_blocks_device_showcase_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_pages_v_blocks_device_showcase_links";
  INSERT INTO "_pages_v_blocks_device_showcase_locales" ("badge", "eyebrow", "heading", "text", "_locale", "_parent_id") SELECT "badge", "eyebrow", "heading", "text", 'he', "id" FROM "_pages_v_blocks_device_showcase";
  INSERT INTO "_pages_v_blocks_services_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_pages_v_blocks_services_grid";
  INSERT INTO "_pages_v_blocks_pricing_locales" ("eyebrow", "heading", "intro", "cta_label", "note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "cta_label", "note", 'he', "id" FROM "_pages_v_blocks_pricing";
  INSERT INTO "_pages_v_blocks_feature_grid_items_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "_pages_v_blocks_feature_grid_items";
  INSERT INTO "_pages_v_blocks_feature_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_pages_v_blocks_feature_grid";
  INSERT INTO "_pages_v_blocks_project_gallery_locales" ("heading", "intro", "_locale", "_parent_id") SELECT "heading", "intro", 'he', "id" FROM "_pages_v_blocks_project_gallery";
  INSERT INTO "_pages_v_blocks_projects_grid_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "_pages_v_blocks_projects_grid";
  INSERT INTO "_pages_v_blocks_process_steps_steps_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "_pages_v_blocks_process_steps_steps";
  INSERT INTO "_pages_v_blocks_process_steps_locales" ("eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", 'he', "id" FROM "_pages_v_blocks_process_steps";
  INSERT INTO "_pages_v_blocks_stats_items_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "_pages_v_blocks_stats_items";
  INSERT INTO "_pages_v_blocks_stats_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_pages_v_blocks_stats";
  INSERT INTO "_pages_v_blocks_testimonials_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_pages_v_blocks_testimonials";
  INSERT INTO "_pages_v_blocks_faq_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_pages_v_blocks_faq";
  INSERT INTO "_pages_v_blocks_logo_cloud_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "_pages_v_blocks_logo_cloud";
  INSERT INTO "_pages_v_blocks_blog_teaser_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "_pages_v_blocks_blog_teaser";
  INSERT INTO "_pages_v_blocks_cta_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_pages_v_blocks_cta_links";
  INSERT INTO "_pages_v_blocks_cta_locales" ("heading", "text", "_locale", "_parent_id") SELECT "heading", "text", 'he', "id" FROM "_pages_v_blocks_cta";
  INSERT INTO "_pages_v_blocks_contact_start_project_types_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "_pages_v_blocks_contact_start_project_types";
  INSERT INTO "_pages_v_blocks_contact_start_faqs_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'he', "id" FROM "_pages_v_blocks_contact_start_faqs";
  INSERT INTO "_pages_v_blocks_contact_start_locales" ("heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", "_locale", "_parent_id") SELECT "heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", 'he', "id" FROM "_pages_v_blocks_contact_start";
  INSERT INTO "_pages_v_blocks_contact_form_locales" ("eyebrow", "heading", "intro", "submit_label", "success_message", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "submit_label", "success_message", 'he', "id" FROM "_pages_v_blocks_contact_form";
  INSERT INTO "_pages_v_locales" ("version_title", "version_meta_title", "version_meta_image_id", "version_meta_description", "_locale", "_parent_id") SELECT "version_title", "version_meta_title", "version_meta_image_id", "version_meta_description", 'he', "id" FROM "_pages_v";
  INSERT INTO "services_pricing_niches_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_pricing_niches";
  INSERT INTO "services_pricing_process_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_pricing_process";
  INSERT INTO "services_pricing_included_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_pricing_included";
  INSERT INTO "services_menu_capabilities_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_menu_capabilities";
  INSERT INTO "services_features_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "services_features";
  INSERT INTO "services_blocks_hero_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "services_blocks_hero_links";
  INSERT INTO "services_blocks_hero_bubbles_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_blocks_hero_bubbles";
  INSERT INTO "services_blocks_hero_highlights_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_blocks_hero_highlights";
  INSERT INTO "services_blocks_hero_locales" ("eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", 'he', "id" FROM "services_blocks_hero";
  INSERT INTO "services_blocks_manifesto_lines_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_blocks_manifesto_lines";
  INSERT INTO "services_blocks_manifesto_index_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "services_blocks_manifesto_index";
  INSERT INTO "services_blocks_manifesto_locales" ("question", "approach", "person_name", "person_role", "person_text", "_locale", "_parent_id") SELECT "question", "approach", "person_name", "person_role", "person_text", 'he', "id" FROM "services_blocks_manifesto";
  INSERT INTO "services_blocks_work_rail_locales" ("heading", "closing_title", "closing_link_label", "_locale", "_parent_id") SELECT "heading", "closing_title", "closing_link_label", 'he', "id" FROM "services_blocks_work_rail";
  INSERT INTO "services_blocks_service_stack_cards_locales" ("label", "title", "description", "link_label", "_locale", "_parent_id") SELECT "label", "title", "description", "link_label", 'he', "id" FROM "services_blocks_service_stack_cards";
  INSERT INTO "services_blocks_service_stack_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "services_blocks_service_stack";
  INSERT INTO "services_blocks_service_menu_locales" ("heading", "intro", "note", "proof_lead", "proof_label", "_locale", "_parent_id") SELECT "heading", "intro", "note", "proof_lead", "proof_label", 'he', "id" FROM "services_blocks_service_menu";
  INSERT INTO "services_blocks_statement_locales" ("heading", "text", "cta_label", "cta_note", "_locale", "_parent_id") SELECT "heading", "text", "cta_label", "cta_note", 'he', "id" FROM "services_blocks_statement";
  INSERT INTO "services_blocks_quote_rotator_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "services_blocks_quote_rotator";
  INSERT INTO "services_blocks_project_stories_stories_locales" ("label", "headline", "text", "link_label", "_locale", "_parent_id") SELECT "label", "headline", "text", "link_label", 'he', "id" FROM "services_blocks_project_stories_stories";
  INSERT INTO "services_blocks_project_stories_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "services_blocks_project_stories";
  INSERT INTO "services_blocks_capabilities_items_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_blocks_capabilities_items";
  INSERT INTO "services_blocks_capabilities_locales" ("statement", "note", "closing", "link_label", "_locale", "_parent_id") SELECT "statement", "note", "closing", "link_label", 'he', "id" FROM "services_blocks_capabilities";
  INSERT INTO "services_blocks_rich_text_locales" ("content", "_locale", "_parent_id") SELECT "content", 'he', "id" FROM "services_blocks_rich_text";
  INSERT INTO "services_blocks_image_text_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "services_blocks_image_text_links";
  INSERT INTO "services_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'he', "id" FROM "services_blocks_image_text";
  INSERT INTO "services_blocks_founder_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "services_blocks_founder_links";
  INSERT INTO "services_blocks_founder_locales" ("eyebrow", "quote", "text", "signature_text", "name", "role", "_locale", "_parent_id") SELECT "eyebrow", "quote", "text", "signature_text", "name", "role", 'he', "id" FROM "services_blocks_founder";
  INSERT INTO "services_blocks_device_showcase_bullets_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "services_blocks_device_showcase_bullets";
  INSERT INTO "services_blocks_device_showcase_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "services_blocks_device_showcase_links";
  INSERT INTO "services_blocks_device_showcase_locales" ("badge", "eyebrow", "heading", "text", "_locale", "_parent_id") SELECT "badge", "eyebrow", "heading", "text", 'he', "id" FROM "services_blocks_device_showcase";
  INSERT INTO "services_blocks_services_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "services_blocks_services_grid";
  INSERT INTO "services_blocks_pricing_locales" ("eyebrow", "heading", "intro", "cta_label", "note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "cta_label", "note", 'he', "id" FROM "services_blocks_pricing";
  INSERT INTO "services_blocks_feature_grid_items_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "services_blocks_feature_grid_items";
  INSERT INTO "services_blocks_feature_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "services_blocks_feature_grid";
  INSERT INTO "services_blocks_project_gallery_locales" ("heading", "intro", "_locale", "_parent_id") SELECT "heading", "intro", 'he', "id" FROM "services_blocks_project_gallery";
  INSERT INTO "services_blocks_projects_grid_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "services_blocks_projects_grid";
  INSERT INTO "services_blocks_process_steps_steps_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "services_blocks_process_steps_steps";
  INSERT INTO "services_blocks_process_steps_locales" ("eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", 'he', "id" FROM "services_blocks_process_steps";
  INSERT INTO "services_blocks_stats_items_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "services_blocks_stats_items";
  INSERT INTO "services_blocks_stats_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "services_blocks_stats";
  INSERT INTO "services_blocks_testimonials_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "services_blocks_testimonials";
  INSERT INTO "services_blocks_faq_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "services_blocks_faq";
  INSERT INTO "services_blocks_logo_cloud_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "services_blocks_logo_cloud";
  INSERT INTO "services_blocks_blog_teaser_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "services_blocks_blog_teaser";
  INSERT INTO "services_blocks_cta_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "services_blocks_cta_links";
  INSERT INTO "services_blocks_cta_locales" ("heading", "text", "_locale", "_parent_id") SELECT "heading", "text", 'he', "id" FROM "services_blocks_cta";
  INSERT INTO "services_blocks_contact_start_project_types_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "services_blocks_contact_start_project_types";
  INSERT INTO "services_blocks_contact_start_faqs_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'he', "id" FROM "services_blocks_contact_start_faqs";
  INSERT INTO "services_blocks_contact_start_locales" ("heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", "_locale", "_parent_id") SELECT "heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", 'he', "id" FROM "services_blocks_contact_start";
  INSERT INTO "services_blocks_contact_form_locales" ("eyebrow", "heading", "intro", "submit_label", "success_message", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "submit_label", "success_message", 'he', "id" FROM "services_blocks_contact_form";
  INSERT INTO "services_locales" ("title", "excerpt", "pricing_price_note", "pricing_badge", "pricing_purpose", "pricing_ideal_for", "menu_heading", "menu_text", "menu_cta_label", "menu_contact_type", "content", "meta_title", "meta_image_id", "meta_description", "_locale", "_parent_id") SELECT "title", "excerpt", "pricing_price_note", "pricing_badge", "pricing_purpose", "pricing_ideal_for", "menu_heading", "menu_text", "menu_cta_label", "menu_contact_type", "content", "meta_title", "meta_image_id", "meta_description", 'he', "id" FROM "services";
  INSERT INTO "_services_v_version_pricing_niches_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_version_pricing_niches";
  INSERT INTO "_services_v_version_pricing_process_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_version_pricing_process";
  INSERT INTO "_services_v_version_pricing_included_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_version_pricing_included";
  INSERT INTO "_services_v_version_menu_capabilities_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_version_menu_capabilities";
  INSERT INTO "_services_v_version_features_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "_services_v_version_features";
  INSERT INTO "_services_v_blocks_hero_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_services_v_blocks_hero_links";
  INSERT INTO "_services_v_blocks_hero_bubbles_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_blocks_hero_bubbles";
  INSERT INTO "_services_v_blocks_hero_highlights_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_blocks_hero_highlights";
  INSERT INTO "_services_v_blocks_hero_locales" ("eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", 'he', "id" FROM "_services_v_blocks_hero";
  INSERT INTO "_services_v_blocks_manifesto_lines_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_blocks_manifesto_lines";
  INSERT INTO "_services_v_blocks_manifesto_index_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_services_v_blocks_manifesto_index";
  INSERT INTO "_services_v_blocks_manifesto_locales" ("question", "approach", "person_name", "person_role", "person_text", "_locale", "_parent_id") SELECT "question", "approach", "person_name", "person_role", "person_text", 'he', "id" FROM "_services_v_blocks_manifesto";
  INSERT INTO "_services_v_blocks_work_rail_locales" ("heading", "closing_title", "closing_link_label", "_locale", "_parent_id") SELECT "heading", "closing_title", "closing_link_label", 'he', "id" FROM "_services_v_blocks_work_rail";
  INSERT INTO "_services_v_blocks_service_stack_cards_locales" ("label", "title", "description", "link_label", "_locale", "_parent_id") SELECT "label", "title", "description", "link_label", 'he', "id" FROM "_services_v_blocks_service_stack_cards";
  INSERT INTO "_services_v_blocks_service_stack_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "_services_v_blocks_service_stack";
  INSERT INTO "_services_v_blocks_service_menu_locales" ("heading", "intro", "note", "proof_lead", "proof_label", "_locale", "_parent_id") SELECT "heading", "intro", "note", "proof_lead", "proof_label", 'he', "id" FROM "_services_v_blocks_service_menu";
  INSERT INTO "_services_v_blocks_statement_locales" ("heading", "text", "cta_label", "cta_note", "_locale", "_parent_id") SELECT "heading", "text", "cta_label", "cta_note", 'he', "id" FROM "_services_v_blocks_statement";
  INSERT INTO "_services_v_blocks_quote_rotator_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "_services_v_blocks_quote_rotator";
  INSERT INTO "_services_v_blocks_project_stories_stories_locales" ("label", "headline", "text", "link_label", "_locale", "_parent_id") SELECT "label", "headline", "text", "link_label", 'he', "id" FROM "_services_v_blocks_project_stories_stories";
  INSERT INTO "_services_v_blocks_project_stories_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_services_v_blocks_project_stories";
  INSERT INTO "_services_v_blocks_capabilities_items_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_blocks_capabilities_items";
  INSERT INTO "_services_v_blocks_capabilities_locales" ("statement", "note", "closing", "link_label", "_locale", "_parent_id") SELECT "statement", "note", "closing", "link_label", 'he', "id" FROM "_services_v_blocks_capabilities";
  INSERT INTO "_services_v_blocks_rich_text_locales" ("content", "_locale", "_parent_id") SELECT "content", 'he', "id" FROM "_services_v_blocks_rich_text";
  INSERT INTO "_services_v_blocks_image_text_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_services_v_blocks_image_text_links";
  INSERT INTO "_services_v_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'he', "id" FROM "_services_v_blocks_image_text";
  INSERT INTO "_services_v_blocks_founder_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_services_v_blocks_founder_links";
  INSERT INTO "_services_v_blocks_founder_locales" ("eyebrow", "quote", "text", "signature_text", "name", "role", "_locale", "_parent_id") SELECT "eyebrow", "quote", "text", "signature_text", "name", "role", 'he', "id" FROM "_services_v_blocks_founder";
  INSERT INTO "_services_v_blocks_device_showcase_bullets_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_services_v_blocks_device_showcase_bullets";
  INSERT INTO "_services_v_blocks_device_showcase_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_services_v_blocks_device_showcase_links";
  INSERT INTO "_services_v_blocks_device_showcase_locales" ("badge", "eyebrow", "heading", "text", "_locale", "_parent_id") SELECT "badge", "eyebrow", "heading", "text", 'he', "id" FROM "_services_v_blocks_device_showcase";
  INSERT INTO "_services_v_blocks_services_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_services_v_blocks_services_grid";
  INSERT INTO "_services_v_blocks_pricing_locales" ("eyebrow", "heading", "intro", "cta_label", "note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "cta_label", "note", 'he', "id" FROM "_services_v_blocks_pricing";
  INSERT INTO "_services_v_blocks_feature_grid_items_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "_services_v_blocks_feature_grid_items";
  INSERT INTO "_services_v_blocks_feature_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_services_v_blocks_feature_grid";
  INSERT INTO "_services_v_blocks_project_gallery_locales" ("heading", "intro", "_locale", "_parent_id") SELECT "heading", "intro", 'he', "id" FROM "_services_v_blocks_project_gallery";
  INSERT INTO "_services_v_blocks_projects_grid_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "_services_v_blocks_projects_grid";
  INSERT INTO "_services_v_blocks_process_steps_steps_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "_services_v_blocks_process_steps_steps";
  INSERT INTO "_services_v_blocks_process_steps_locales" ("eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", 'he', "id" FROM "_services_v_blocks_process_steps";
  INSERT INTO "_services_v_blocks_stats_items_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "_services_v_blocks_stats_items";
  INSERT INTO "_services_v_blocks_stats_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_services_v_blocks_stats";
  INSERT INTO "_services_v_blocks_testimonials_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_services_v_blocks_testimonials";
  INSERT INTO "_services_v_blocks_faq_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_services_v_blocks_faq";
  INSERT INTO "_services_v_blocks_logo_cloud_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "_services_v_blocks_logo_cloud";
  INSERT INTO "_services_v_blocks_blog_teaser_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "_services_v_blocks_blog_teaser";
  INSERT INTO "_services_v_blocks_cta_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_services_v_blocks_cta_links";
  INSERT INTO "_services_v_blocks_cta_locales" ("heading", "text", "_locale", "_parent_id") SELECT "heading", "text", 'he', "id" FROM "_services_v_blocks_cta";
  INSERT INTO "_services_v_blocks_contact_start_project_types_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "_services_v_blocks_contact_start_project_types";
  INSERT INTO "_services_v_blocks_contact_start_faqs_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'he', "id" FROM "_services_v_blocks_contact_start_faqs";
  INSERT INTO "_services_v_blocks_contact_start_locales" ("heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", "_locale", "_parent_id") SELECT "heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", 'he', "id" FROM "_services_v_blocks_contact_start";
  INSERT INTO "_services_v_blocks_contact_form_locales" ("eyebrow", "heading", "intro", "submit_label", "success_message", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "submit_label", "success_message", 'he', "id" FROM "_services_v_blocks_contact_form";
  INSERT INTO "_services_v_locales" ("version_title", "version_excerpt", "version_pricing_price_note", "version_pricing_badge", "version_pricing_purpose", "version_pricing_ideal_for", "version_menu_heading", "version_menu_text", "version_menu_cta_label", "version_menu_contact_type", "version_content", "version_meta_title", "version_meta_image_id", "version_meta_description", "_locale", "_parent_id") SELECT "version_title", "version_excerpt", "version_pricing_price_note", "version_pricing_badge", "version_pricing_purpose", "version_pricing_ideal_for", "version_menu_heading", "version_menu_text", "version_menu_cta_label", "version_menu_contact_type", "version_content", "version_meta_title", "version_meta_image_id", "version_meta_description", 'he', "id" FROM "_services_v";
  INSERT INTO "projects_details_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "projects_details";
  INSERT INTO "projects_results_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "projects_results";
  INSERT INTO "projects_blocks_hero_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "projects_blocks_hero_links";
  INSERT INTO "projects_blocks_hero_bubbles_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "projects_blocks_hero_bubbles";
  INSERT INTO "projects_blocks_hero_highlights_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "projects_blocks_hero_highlights";
  INSERT INTO "projects_blocks_hero_locales" ("eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", 'he', "id" FROM "projects_blocks_hero";
  INSERT INTO "projects_blocks_manifesto_lines_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "projects_blocks_manifesto_lines";
  INSERT INTO "projects_blocks_manifesto_index_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "projects_blocks_manifesto_index";
  INSERT INTO "projects_blocks_manifesto_locales" ("question", "approach", "person_name", "person_role", "person_text", "_locale", "_parent_id") SELECT "question", "approach", "person_name", "person_role", "person_text", 'he', "id" FROM "projects_blocks_manifesto";
  INSERT INTO "projects_blocks_work_rail_locales" ("heading", "closing_title", "closing_link_label", "_locale", "_parent_id") SELECT "heading", "closing_title", "closing_link_label", 'he', "id" FROM "projects_blocks_work_rail";
  INSERT INTO "projects_blocks_service_stack_cards_locales" ("label", "title", "description", "link_label", "_locale", "_parent_id") SELECT "label", "title", "description", "link_label", 'he', "id" FROM "projects_blocks_service_stack_cards";
  INSERT INTO "projects_blocks_service_stack_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "projects_blocks_service_stack";
  INSERT INTO "projects_blocks_service_menu_locales" ("heading", "intro", "note", "proof_lead", "proof_label", "_locale", "_parent_id") SELECT "heading", "intro", "note", "proof_lead", "proof_label", 'he', "id" FROM "projects_blocks_service_menu";
  INSERT INTO "projects_blocks_statement_locales" ("heading", "text", "cta_label", "cta_note", "_locale", "_parent_id") SELECT "heading", "text", "cta_label", "cta_note", 'he', "id" FROM "projects_blocks_statement";
  INSERT INTO "projects_blocks_quote_rotator_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "projects_blocks_quote_rotator";
  INSERT INTO "projects_blocks_project_stories_stories_locales" ("label", "headline", "text", "link_label", "_locale", "_parent_id") SELECT "label", "headline", "text", "link_label", 'he', "id" FROM "projects_blocks_project_stories_stories";
  INSERT INTO "projects_blocks_project_stories_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "projects_blocks_project_stories";
  INSERT INTO "projects_blocks_capabilities_items_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "projects_blocks_capabilities_items";
  INSERT INTO "projects_blocks_capabilities_locales" ("statement", "note", "closing", "link_label", "_locale", "_parent_id") SELECT "statement", "note", "closing", "link_label", 'he', "id" FROM "projects_blocks_capabilities";
  INSERT INTO "projects_blocks_rich_text_locales" ("content", "_locale", "_parent_id") SELECT "content", 'he', "id" FROM "projects_blocks_rich_text";
  INSERT INTO "projects_blocks_image_text_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "projects_blocks_image_text_links";
  INSERT INTO "projects_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'he', "id" FROM "projects_blocks_image_text";
  INSERT INTO "projects_blocks_founder_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "projects_blocks_founder_links";
  INSERT INTO "projects_blocks_founder_locales" ("eyebrow", "quote", "text", "signature_text", "name", "role", "_locale", "_parent_id") SELECT "eyebrow", "quote", "text", "signature_text", "name", "role", 'he', "id" FROM "projects_blocks_founder";
  INSERT INTO "projects_blocks_device_showcase_bullets_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "projects_blocks_device_showcase_bullets";
  INSERT INTO "projects_blocks_device_showcase_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "projects_blocks_device_showcase_links";
  INSERT INTO "projects_blocks_device_showcase_locales" ("badge", "eyebrow", "heading", "text", "_locale", "_parent_id") SELECT "badge", "eyebrow", "heading", "text", 'he', "id" FROM "projects_blocks_device_showcase";
  INSERT INTO "projects_blocks_services_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "projects_blocks_services_grid";
  INSERT INTO "projects_blocks_pricing_locales" ("eyebrow", "heading", "intro", "cta_label", "note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "cta_label", "note", 'he', "id" FROM "projects_blocks_pricing";
  INSERT INTO "projects_blocks_feature_grid_items_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "projects_blocks_feature_grid_items";
  INSERT INTO "projects_blocks_feature_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "projects_blocks_feature_grid";
  INSERT INTO "projects_blocks_project_gallery_locales" ("heading", "intro", "_locale", "_parent_id") SELECT "heading", "intro", 'he', "id" FROM "projects_blocks_project_gallery";
  INSERT INTO "projects_blocks_projects_grid_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "projects_blocks_projects_grid";
  INSERT INTO "projects_blocks_process_steps_steps_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "projects_blocks_process_steps_steps";
  INSERT INTO "projects_blocks_process_steps_locales" ("eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", 'he', "id" FROM "projects_blocks_process_steps";
  INSERT INTO "projects_blocks_stats_items_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "projects_blocks_stats_items";
  INSERT INTO "projects_blocks_stats_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "projects_blocks_stats";
  INSERT INTO "projects_blocks_testimonials_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "projects_blocks_testimonials";
  INSERT INTO "projects_blocks_faq_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "projects_blocks_faq";
  INSERT INTO "projects_blocks_logo_cloud_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "projects_blocks_logo_cloud";
  INSERT INTO "projects_blocks_blog_teaser_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "projects_blocks_blog_teaser";
  INSERT INTO "projects_blocks_cta_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "projects_blocks_cta_links";
  INSERT INTO "projects_blocks_cta_locales" ("heading", "text", "_locale", "_parent_id") SELECT "heading", "text", 'he', "id" FROM "projects_blocks_cta";
  INSERT INTO "projects_blocks_contact_start_project_types_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "projects_blocks_contact_start_project_types";
  INSERT INTO "projects_blocks_contact_start_faqs_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'he', "id" FROM "projects_blocks_contact_start_faqs";
  INSERT INTO "projects_blocks_contact_start_locales" ("heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", "_locale", "_parent_id") SELECT "heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", 'he', "id" FROM "projects_blocks_contact_start";
  INSERT INTO "projects_blocks_contact_form_locales" ("eyebrow", "heading", "intro", "submit_label", "success_message", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "submit_label", "success_message", 'he', "id" FROM "projects_blocks_contact_form";
  INSERT INTO "projects_locales" ("title", "client", "excerpt", "need", "answer", "mobile_note", "challenge", "solution", "meta_title", "meta_image_id", "meta_description", "_locale", "_parent_id") SELECT "title", "client", "excerpt", "need", "answer", "mobile_note", "challenge", "solution", "meta_title", "meta_image_id", "meta_description", 'he', "id" FROM "projects";
  INSERT INTO "_projects_v_version_details_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "_projects_v_version_details";
  INSERT INTO "_projects_v_version_results_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "_projects_v_version_results";
  INSERT INTO "_projects_v_blocks_hero_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_projects_v_blocks_hero_links";
  INSERT INTO "_projects_v_blocks_hero_bubbles_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_projects_v_blocks_hero_bubbles";
  INSERT INTO "_projects_v_blocks_hero_highlights_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_projects_v_blocks_hero_highlights";
  INSERT INTO "_projects_v_blocks_hero_locales" ("eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "subheading", "grow_word", "signature_text", "proof_value", "proof_label", 'he', "id" FROM "_projects_v_blocks_hero";
  INSERT INTO "_projects_v_blocks_manifesto_lines_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_projects_v_blocks_manifesto_lines";
  INSERT INTO "_projects_v_blocks_manifesto_index_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_projects_v_blocks_manifesto_index";
  INSERT INTO "_projects_v_blocks_manifesto_locales" ("question", "approach", "person_name", "person_role", "person_text", "_locale", "_parent_id") SELECT "question", "approach", "person_name", "person_role", "person_text", 'he', "id" FROM "_projects_v_blocks_manifesto";
  INSERT INTO "_projects_v_blocks_work_rail_locales" ("heading", "closing_title", "closing_link_label", "_locale", "_parent_id") SELECT "heading", "closing_title", "closing_link_label", 'he', "id" FROM "_projects_v_blocks_work_rail";
  INSERT INTO "_projects_v_blocks_service_stack_cards_locales" ("label", "title", "description", "link_label", "_locale", "_parent_id") SELECT "label", "title", "description", "link_label", 'he', "id" FROM "_projects_v_blocks_service_stack_cards";
  INSERT INTO "_projects_v_blocks_service_stack_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "_projects_v_blocks_service_stack";
  INSERT INTO "_projects_v_blocks_service_menu_locales" ("heading", "intro", "note", "proof_lead", "proof_label", "_locale", "_parent_id") SELECT "heading", "intro", "note", "proof_lead", "proof_label", 'he', "id" FROM "_projects_v_blocks_service_menu";
  INSERT INTO "_projects_v_blocks_statement_locales" ("heading", "text", "cta_label", "cta_note", "_locale", "_parent_id") SELECT "heading", "text", "cta_label", "cta_note", 'he', "id" FROM "_projects_v_blocks_statement";
  INSERT INTO "_projects_v_blocks_quote_rotator_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "_projects_v_blocks_quote_rotator";
  INSERT INTO "_projects_v_blocks_project_stories_stories_locales" ("label", "headline", "text", "link_label", "_locale", "_parent_id") SELECT "label", "headline", "text", "link_label", 'he', "id" FROM "_projects_v_blocks_project_stories_stories";
  INSERT INTO "_projects_v_blocks_project_stories_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_projects_v_blocks_project_stories";
  INSERT INTO "_projects_v_blocks_capabilities_items_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_projects_v_blocks_capabilities_items";
  INSERT INTO "_projects_v_blocks_capabilities_locales" ("statement", "note", "closing", "link_label", "_locale", "_parent_id") SELECT "statement", "note", "closing", "link_label", 'he', "id" FROM "_projects_v_blocks_capabilities";
  INSERT INTO "_projects_v_blocks_rich_text_locales" ("content", "_locale", "_parent_id") SELECT "content", 'he', "id" FROM "_projects_v_blocks_rich_text";
  INSERT INTO "_projects_v_blocks_image_text_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_projects_v_blocks_image_text_links";
  INSERT INTO "_projects_v_blocks_image_text_locales" ("eyebrow", "heading", "content", "_locale", "_parent_id") SELECT "eyebrow", "heading", "content", 'he', "id" FROM "_projects_v_blocks_image_text";
  INSERT INTO "_projects_v_blocks_founder_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_projects_v_blocks_founder_links";
  INSERT INTO "_projects_v_blocks_founder_locales" ("eyebrow", "quote", "text", "signature_text", "name", "role", "_locale", "_parent_id") SELECT "eyebrow", "quote", "text", "signature_text", "name", "role", 'he', "id" FROM "_projects_v_blocks_founder";
  INSERT INTO "_projects_v_blocks_device_showcase_bullets_locales" ("text", "_locale", "_parent_id") SELECT "text", 'he', "id" FROM "_projects_v_blocks_device_showcase_bullets";
  INSERT INTO "_projects_v_blocks_device_showcase_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_projects_v_blocks_device_showcase_links";
  INSERT INTO "_projects_v_blocks_device_showcase_locales" ("badge", "eyebrow", "heading", "text", "_locale", "_parent_id") SELECT "badge", "eyebrow", "heading", "text", 'he', "id" FROM "_projects_v_blocks_device_showcase";
  INSERT INTO "_projects_v_blocks_services_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_projects_v_blocks_services_grid";
  INSERT INTO "_projects_v_blocks_pricing_locales" ("eyebrow", "heading", "intro", "cta_label", "note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "cta_label", "note", 'he', "id" FROM "_projects_v_blocks_pricing";
  INSERT INTO "_projects_v_blocks_feature_grid_items_locales" ("title", "text", "_locale", "_parent_id") SELECT "title", "text", 'he', "id" FROM "_projects_v_blocks_feature_grid_items";
  INSERT INTO "_projects_v_blocks_feature_grid_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_projects_v_blocks_feature_grid";
  INSERT INTO "_projects_v_blocks_project_gallery_locales" ("heading", "intro", "_locale", "_parent_id") SELECT "heading", "intro", 'he', "id" FROM "_projects_v_blocks_project_gallery";
  INSERT INTO "_projects_v_blocks_projects_grid_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "_projects_v_blocks_projects_grid";
  INSERT INTO "_projects_v_blocks_process_steps_steps_locales" ("title", "description", "_locale", "_parent_id") SELECT "title", "description", 'he', "id" FROM "_projects_v_blocks_process_steps_steps";
  INSERT INTO "_projects_v_blocks_process_steps_locales" ("eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "outro_question", "outro_words", "outro_note", 'he', "id" FROM "_projects_v_blocks_process_steps";
  INSERT INTO "_projects_v_blocks_stats_items_locales" ("value", "label", "_locale", "_parent_id") SELECT "value", "label", 'he', "id" FROM "_projects_v_blocks_stats_items";
  INSERT INTO "_projects_v_blocks_stats_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_projects_v_blocks_stats";
  INSERT INTO "_projects_v_blocks_testimonials_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_projects_v_blocks_testimonials";
  INSERT INTO "_projects_v_blocks_faq_locales" ("eyebrow", "heading", "intro", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", 'he', "id" FROM "_projects_v_blocks_faq";
  INSERT INTO "_projects_v_blocks_logo_cloud_locales" ("heading", "_locale", "_parent_id") SELECT "heading", 'he', "id" FROM "_projects_v_blocks_logo_cloud";
  INSERT INTO "_projects_v_blocks_blog_teaser_locales" ("eyebrow", "heading", "intro", "link_label", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "link_label", 'he', "id" FROM "_projects_v_blocks_blog_teaser";
  INSERT INTO "_projects_v_blocks_cta_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "_projects_v_blocks_cta_links";
  INSERT INTO "_projects_v_blocks_cta_locales" ("heading", "text", "_locale", "_parent_id") SELECT "heading", "text", 'he', "id" FROM "_projects_v_blocks_cta";
  INSERT INTO "_projects_v_blocks_contact_start_project_types_locales" ("label", "_locale", "_parent_id") SELECT "label", 'he', "id" FROM "_projects_v_blocks_contact_start_project_types";
  INSERT INTO "_projects_v_blocks_contact_start_faqs_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'he', "id" FROM "_projects_v_blocks_contact_start_faqs";
  INSERT INTO "_projects_v_blocks_contact_start_locales" ("heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", "_locale", "_parent_id") SELECT "heading", "intro", "greeting", "signoff", "direct_message", "faq_heading", 'he', "id" FROM "_projects_v_blocks_contact_start";
  INSERT INTO "_projects_v_blocks_contact_form_locales" ("eyebrow", "heading", "intro", "submit_label", "success_message", "_locale", "_parent_id") SELECT "eyebrow", "heading", "intro", "submit_label", "success_message", 'he', "id" FROM "_projects_v_blocks_contact_form";
  INSERT INTO "_projects_v_locales" ("version_title", "version_client", "version_excerpt", "version_need", "version_answer", "version_mobile_note", "version_challenge", "version_solution", "version_meta_title", "version_meta_image_id", "version_meta_description", "_locale", "_parent_id") SELECT "version_title", "version_client", "version_excerpt", "version_need", "version_answer", "version_mobile_note", "version_challenge", "version_solution", "version_meta_title", "version_meta_image_id", "version_meta_description", 'he', "id" FROM "_projects_v";
  INSERT INTO "posts_locales" ("title", "excerpt", "content", "meta_title", "meta_image_id", "meta_description", "_locale", "_parent_id") SELECT "title", "excerpt", "content", "meta_title", "meta_image_id", "meta_description", 'he', "id" FROM "posts";
  INSERT INTO "_posts_v_locales" ("version_title", "version_excerpt", "version_content", "version_meta_title", "version_meta_image_id", "version_meta_description", "_locale", "_parent_id") SELECT "version_title", "version_excerpt", "version_content", "version_meta_title", "version_meta_image_id", "version_meta_description", 'he', "id" FROM "_posts_v";
  INSERT INTO "categories_locales" ("title", "_locale", "_parent_id") SELECT "title", 'he', "id" FROM "categories";
  INSERT INTO "testimonials_locales" ("quote", "name", "role", "company", "_locale", "_parent_id") SELECT "quote", "name", "role", "company", 'he', "id" FROM "testimonials";
  INSERT INTO "faqs_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'he', "id" FROM "faqs";
  INSERT INTO "clients_locales" ("name", "_locale", "_parent_id") SELECT "name", 'he', "id" FROM "clients";
  INSERT INTO "media_locales" ("alt", "caption", "_locale", "_parent_id") SELECT "alt", "caption", 'he', "id" FROM "media";
  INSERT INTO "header_nav_items_children_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "header_nav_items_children";
  INSERT INTO "header_nav_items_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "header_nav_items";
  INSERT INTO "header_locales" ("cta_label", "_locale", "_parent_id") SELECT "cta_label", 'he', "id" FROM "header";
  INSERT INTO "footer_columns_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "footer_columns_links";
  INSERT INTO "footer_columns_locales" ("title", "_locale", "_parent_id") SELECT "title", 'he', "id" FROM "footer_columns";
  INSERT INTO "footer_bottom_links_locales" ("link_label", "_locale", "_parent_id") SELECT "link_label", 'he', "id" FROM "footer_bottom_links";
  INSERT INTO "footer_locales" ("about", "copyright", "_locale", "_parent_id") SELECT "about", "copyright", 'he', "id" FROM "footer";
  INSERT INTO "site_settings_locales" ("tagline", "contact_whatsapp_message", "contact_address", "contact_hours", "seo_title_template", "seo_default_description", "_locale", "_parent_id") SELECT "tagline", "contact_whatsapp_message", "contact_address", "contact_hours", "seo_title_template", "seo_default_description", 'he', "id" FROM "site_settings";
  UPDATE "projects_texts" SET "locale" = 'he';
  UPDATE "_projects_v_texts" SET "locale" = 'he';

  ALTER TABLE "pages_blocks_hero_links" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_hero_bubbles" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_hero_highlights" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "subheading";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "grow_word";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "signature_text";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "proof_value";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "proof_label";
  ALTER TABLE "pages_blocks_manifesto_lines" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_manifesto_index" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_manifesto" DROP COLUMN "question";
  ALTER TABLE "pages_blocks_manifesto" DROP COLUMN "approach";
  ALTER TABLE "pages_blocks_manifesto" DROP COLUMN "person_name";
  ALTER TABLE "pages_blocks_manifesto" DROP COLUMN "person_role";
  ALTER TABLE "pages_blocks_manifesto" DROP COLUMN "person_text";
  ALTER TABLE "about_experience_points" DROP COLUMN "text";
  ALTER TABLE "about_proof_screens" DROP COLUMN "label";
  ALTER TABLE "about" DROP COLUMN "intro_eyebrow";
  ALTER TABLE "about" DROP COLUMN "intro_heading";
  ALTER TABLE "about" DROP COLUMN "intro_text";
  ALTER TABLE "about" DROP COLUMN "experience_eyebrow";
  ALTER TABLE "about" DROP COLUMN "experience_label";
  ALTER TABLE "about" DROP COLUMN "experience_text";
  ALTER TABLE "about" DROP COLUMN "founder_eyebrow";
  ALTER TABLE "about" DROP COLUMN "founder_headline";
  ALTER TABLE "about" DROP COLUMN "founder_name";
  ALTER TABLE "about" DROP COLUMN "founder_role";
  ALTER TABLE "about" DROP COLUMN "founder_text";
  ALTER TABLE "about" DROP COLUMN "proof_eyebrow";
  ALTER TABLE "about" DROP COLUMN "proof_heading";
  ALTER TABLE "about" DROP COLUMN "proof_text";
  ALTER TABLE "about" DROP COLUMN "proof_link_label";
  ALTER TABLE "about" DROP COLUMN "closing_heading";
  ALTER TABLE "about" DROP COLUMN "closing_text";
  ALTER TABLE "about" DROP COLUMN "closing_primary_label";
  ALTER TABLE "about" DROP COLUMN "closing_secondary_label";
  ALTER TABLE "pages_blocks_work_rail" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_work_rail" DROP COLUMN "closing_title";
  ALTER TABLE "pages_blocks_work_rail" DROP COLUMN "closing_link_label";
  ALTER TABLE "pages_blocks_service_stack_cards" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_service_stack_cards" DROP COLUMN "title";
  ALTER TABLE "pages_blocks_service_stack_cards" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_service_stack_cards" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_service_stack" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_service_menu" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_service_menu" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_service_menu" DROP COLUMN "note";
  ALTER TABLE "pages_blocks_service_menu" DROP COLUMN "proof_lead";
  ALTER TABLE "pages_blocks_service_menu" DROP COLUMN "proof_label";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "cta_label";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "cta_note";
  ALTER TABLE "pages_blocks_quote_rotator" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_project_stories_stories" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_project_stories_stories" DROP COLUMN "headline";
  ALTER TABLE "pages_blocks_project_stories_stories" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_project_stories_stories" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_project_stories" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_project_stories" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_project_stories" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_capabilities_items" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_capabilities" DROP COLUMN "statement";
  ALTER TABLE "pages_blocks_capabilities" DROP COLUMN "note";
  ALTER TABLE "pages_blocks_capabilities" DROP COLUMN "closing";
  ALTER TABLE "pages_blocks_capabilities" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "pages_blocks_image_text_links" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "pages_blocks_founder_links" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_founder" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_founder" DROP COLUMN "quote";
  ALTER TABLE "pages_blocks_founder" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_founder" DROP COLUMN "signature_text";
  ALTER TABLE "pages_blocks_founder" DROP COLUMN "name";
  ALTER TABLE "pages_blocks_founder" DROP COLUMN "role";
  ALTER TABLE "pages_blocks_device_showcase_bullets" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_device_showcase_links" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_device_showcase" DROP COLUMN "badge";
  ALTER TABLE "pages_blocks_device_showcase" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_device_showcase" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_device_showcase" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_services_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_services_grid" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_services_grid" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "cta_label";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "note";
  ALTER TABLE "pages_blocks_feature_grid_items" DROP COLUMN "title";
  ALTER TABLE "pages_blocks_feature_grid_items" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_project_gallery" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_project_gallery" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_projects_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_projects_grid" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_projects_grid" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_projects_grid" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_process_steps_steps" DROP COLUMN "title";
  ALTER TABLE "pages_blocks_process_steps_steps" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "outro_question";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "outro_words";
  ALTER TABLE "pages_blocks_process_steps" DROP COLUMN "outro_note";
  ALTER TABLE "pages_blocks_stats_items" DROP COLUMN "value";
  ALTER TABLE "pages_blocks_stats_items" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_stats" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_stats" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_stats" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_logo_cloud" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_blog_teaser" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_blog_teaser" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_blog_teaser" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_blog_teaser" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_cta_links" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_contact_start_project_types" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_contact_start_faqs" DROP COLUMN "question";
  ALTER TABLE "pages_blocks_contact_start_faqs" DROP COLUMN "answer";
  ALTER TABLE "pages_blocks_contact_start" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_contact_start" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_contact_start" DROP COLUMN "greeting";
  ALTER TABLE "pages_blocks_contact_start" DROP COLUMN "signoff";
  ALTER TABLE "pages_blocks_contact_start" DROP COLUMN "direct_message";
  ALTER TABLE "pages_blocks_contact_start" DROP COLUMN "faq_heading";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "submit_label";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "success_message";
  ALTER TABLE "pages" DROP COLUMN "title";
  ALTER TABLE "pages" DROP COLUMN "meta_title";
  ALTER TABLE "pages" DROP COLUMN "meta_image_id";
  ALTER TABLE "pages" DROP COLUMN "meta_description";
  ALTER TABLE "_pages_v_blocks_hero_links" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_hero_bubbles" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_hero_highlights" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "subheading";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "grow_word";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "signature_text";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "proof_value";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "proof_label";
  ALTER TABLE "_pages_v_blocks_manifesto_lines" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_manifesto_index" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_manifesto" DROP COLUMN "question";
  ALTER TABLE "_pages_v_blocks_manifesto" DROP COLUMN "approach";
  ALTER TABLE "_pages_v_blocks_manifesto" DROP COLUMN "person_name";
  ALTER TABLE "_pages_v_blocks_manifesto" DROP COLUMN "person_role";
  ALTER TABLE "_pages_v_blocks_manifesto" DROP COLUMN "person_text";
  ALTER TABLE "_about_v_experience_points" DROP COLUMN "text";
  ALTER TABLE "_about_v_proof_screens" DROP COLUMN "label";
  ALTER TABLE "_about_v" DROP COLUMN "intro_eyebrow";
  ALTER TABLE "_about_v" DROP COLUMN "intro_heading";
  ALTER TABLE "_about_v" DROP COLUMN "intro_text";
  ALTER TABLE "_about_v" DROP COLUMN "experience_eyebrow";
  ALTER TABLE "_about_v" DROP COLUMN "experience_label";
  ALTER TABLE "_about_v" DROP COLUMN "experience_text";
  ALTER TABLE "_about_v" DROP COLUMN "founder_eyebrow";
  ALTER TABLE "_about_v" DROP COLUMN "founder_headline";
  ALTER TABLE "_about_v" DROP COLUMN "founder_name";
  ALTER TABLE "_about_v" DROP COLUMN "founder_role";
  ALTER TABLE "_about_v" DROP COLUMN "founder_text";
  ALTER TABLE "_about_v" DROP COLUMN "proof_eyebrow";
  ALTER TABLE "_about_v" DROP COLUMN "proof_heading";
  ALTER TABLE "_about_v" DROP COLUMN "proof_text";
  ALTER TABLE "_about_v" DROP COLUMN "proof_link_label";
  ALTER TABLE "_about_v" DROP COLUMN "closing_heading";
  ALTER TABLE "_about_v" DROP COLUMN "closing_text";
  ALTER TABLE "_about_v" DROP COLUMN "closing_primary_label";
  ALTER TABLE "_about_v" DROP COLUMN "closing_secondary_label";
  ALTER TABLE "_pages_v_blocks_work_rail" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_work_rail" DROP COLUMN "closing_title";
  ALTER TABLE "_pages_v_blocks_work_rail" DROP COLUMN "closing_link_label";
  ALTER TABLE "_pages_v_blocks_service_stack_cards" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_service_stack_cards" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_service_stack_cards" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_service_stack_cards" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_service_stack" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_service_menu" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_service_menu" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_service_menu" DROP COLUMN "note";
  ALTER TABLE "_pages_v_blocks_service_menu" DROP COLUMN "proof_lead";
  ALTER TABLE "_pages_v_blocks_service_menu" DROP COLUMN "proof_label";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "cta_label";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "cta_note";
  ALTER TABLE "_pages_v_blocks_quote_rotator" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_project_stories_stories" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_project_stories_stories" DROP COLUMN "headline";
  ALTER TABLE "_pages_v_blocks_project_stories_stories" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_project_stories_stories" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_project_stories" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_project_stories" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_project_stories" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_capabilities_items" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_capabilities" DROP COLUMN "statement";
  ALTER TABLE "_pages_v_blocks_capabilities" DROP COLUMN "note";
  ALTER TABLE "_pages_v_blocks_capabilities" DROP COLUMN "closing";
  ALTER TABLE "_pages_v_blocks_capabilities" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "_pages_v_blocks_image_text_links" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "_pages_v_blocks_founder_links" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_founder" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_founder" DROP COLUMN "quote";
  ALTER TABLE "_pages_v_blocks_founder" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_founder" DROP COLUMN "signature_text";
  ALTER TABLE "_pages_v_blocks_founder" DROP COLUMN "name";
  ALTER TABLE "_pages_v_blocks_founder" DROP COLUMN "role";
  ALTER TABLE "_pages_v_blocks_device_showcase_bullets" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_device_showcase_links" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_device_showcase" DROP COLUMN "badge";
  ALTER TABLE "_pages_v_blocks_device_showcase" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_device_showcase" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_device_showcase" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_services_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_services_grid" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_services_grid" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "cta_label";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "note";
  ALTER TABLE "_pages_v_blocks_feature_grid_items" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_feature_grid_items" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_project_gallery" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_project_gallery" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_projects_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_projects_grid" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_projects_grid" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_projects_grid" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_process_steps_steps" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_process_steps_steps" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "outro_question";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "outro_words";
  ALTER TABLE "_pages_v_blocks_process_steps" DROP COLUMN "outro_note";
  ALTER TABLE "_pages_v_blocks_stats_items" DROP COLUMN "value";
  ALTER TABLE "_pages_v_blocks_stats_items" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_stats" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_stats" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_stats" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_logo_cloud" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_blog_teaser" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_blog_teaser" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_blog_teaser" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_blog_teaser" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_cta_links" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_contact_start_project_types" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_contact_start_faqs" DROP COLUMN "question";
  ALTER TABLE "_pages_v_blocks_contact_start_faqs" DROP COLUMN "answer";
  ALTER TABLE "_pages_v_blocks_contact_start" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_contact_start" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_contact_start" DROP COLUMN "greeting";
  ALTER TABLE "_pages_v_blocks_contact_start" DROP COLUMN "signoff";
  ALTER TABLE "_pages_v_blocks_contact_start" DROP COLUMN "direct_message";
  ALTER TABLE "_pages_v_blocks_contact_start" DROP COLUMN "faq_heading";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "submit_label";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "success_message";
  ALTER TABLE "_pages_v" DROP COLUMN "version_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_meta_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_meta_image_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_meta_description";
  ALTER TABLE "services_pricing_niches" DROP COLUMN "text";
  ALTER TABLE "services_pricing_process" DROP COLUMN "text";
  ALTER TABLE "services_pricing_included" DROP COLUMN "text";
  ALTER TABLE "services_menu_capabilities" DROP COLUMN "text";
  ALTER TABLE "services_features" DROP COLUMN "title";
  ALTER TABLE "services_features" DROP COLUMN "description";
  ALTER TABLE "services_blocks_hero_links" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_hero_bubbles" DROP COLUMN "text";
  ALTER TABLE "services_blocks_hero_highlights" DROP COLUMN "text";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "subheading";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "grow_word";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "signature_text";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "proof_value";
  ALTER TABLE "services_blocks_hero" DROP COLUMN "proof_label";
  ALTER TABLE "services_blocks_manifesto_lines" DROP COLUMN "text";
  ALTER TABLE "services_blocks_manifesto_index" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_manifesto" DROP COLUMN "question";
  ALTER TABLE "services_blocks_manifesto" DROP COLUMN "approach";
  ALTER TABLE "services_blocks_manifesto" DROP COLUMN "person_name";
  ALTER TABLE "services_blocks_manifesto" DROP COLUMN "person_role";
  ALTER TABLE "services_blocks_manifesto" DROP COLUMN "person_text";
  ALTER TABLE "services_blocks_work_rail" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_work_rail" DROP COLUMN "closing_title";
  ALTER TABLE "services_blocks_work_rail" DROP COLUMN "closing_link_label";
  ALTER TABLE "services_blocks_service_stack_cards" DROP COLUMN "label";
  ALTER TABLE "services_blocks_service_stack_cards" DROP COLUMN "title";
  ALTER TABLE "services_blocks_service_stack_cards" DROP COLUMN "description";
  ALTER TABLE "services_blocks_service_stack_cards" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_service_stack" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_service_menu" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_service_menu" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_service_menu" DROP COLUMN "note";
  ALTER TABLE "services_blocks_service_menu" DROP COLUMN "proof_lead";
  ALTER TABLE "services_blocks_service_menu" DROP COLUMN "proof_label";
  ALTER TABLE "services_blocks_statement" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_statement" DROP COLUMN "text";
  ALTER TABLE "services_blocks_statement" DROP COLUMN "cta_label";
  ALTER TABLE "services_blocks_statement" DROP COLUMN "cta_note";
  ALTER TABLE "services_blocks_quote_rotator" DROP COLUMN "label";
  ALTER TABLE "services_blocks_project_stories_stories" DROP COLUMN "label";
  ALTER TABLE "services_blocks_project_stories_stories" DROP COLUMN "headline";
  ALTER TABLE "services_blocks_project_stories_stories" DROP COLUMN "text";
  ALTER TABLE "services_blocks_project_stories_stories" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_project_stories" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_project_stories" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_project_stories" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_capabilities_items" DROP COLUMN "text";
  ALTER TABLE "services_blocks_capabilities" DROP COLUMN "statement";
  ALTER TABLE "services_blocks_capabilities" DROP COLUMN "note";
  ALTER TABLE "services_blocks_capabilities" DROP COLUMN "closing";
  ALTER TABLE "services_blocks_capabilities" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "services_blocks_image_text_links" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "services_blocks_founder_links" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_founder" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_founder" DROP COLUMN "quote";
  ALTER TABLE "services_blocks_founder" DROP COLUMN "text";
  ALTER TABLE "services_blocks_founder" DROP COLUMN "signature_text";
  ALTER TABLE "services_blocks_founder" DROP COLUMN "name";
  ALTER TABLE "services_blocks_founder" DROP COLUMN "role";
  ALTER TABLE "services_blocks_device_showcase_bullets" DROP COLUMN "text";
  ALTER TABLE "services_blocks_device_showcase_links" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_device_showcase" DROP COLUMN "badge";
  ALTER TABLE "services_blocks_device_showcase" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_device_showcase" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_device_showcase" DROP COLUMN "text";
  ALTER TABLE "services_blocks_services_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_services_grid" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_services_grid" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_pricing" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_pricing" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_pricing" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_pricing" DROP COLUMN "cta_label";
  ALTER TABLE "services_blocks_pricing" DROP COLUMN "note";
  ALTER TABLE "services_blocks_feature_grid_items" DROP COLUMN "title";
  ALTER TABLE "services_blocks_feature_grid_items" DROP COLUMN "text";
  ALTER TABLE "services_blocks_feature_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_feature_grid" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_feature_grid" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_project_gallery" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_project_gallery" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_projects_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_projects_grid" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_projects_grid" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_projects_grid" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_process_steps_steps" DROP COLUMN "title";
  ALTER TABLE "services_blocks_process_steps_steps" DROP COLUMN "description";
  ALTER TABLE "services_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_process_steps" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_process_steps" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_process_steps" DROP COLUMN "outro_question";
  ALTER TABLE "services_blocks_process_steps" DROP COLUMN "outro_words";
  ALTER TABLE "services_blocks_process_steps" DROP COLUMN "outro_note";
  ALTER TABLE "services_blocks_stats_items" DROP COLUMN "value";
  ALTER TABLE "services_blocks_stats_items" DROP COLUMN "label";
  ALTER TABLE "services_blocks_stats" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_stats" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_stats" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_testimonials" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_testimonials" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_testimonials" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_faq" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_faq" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_faq" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_logo_cloud" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_blog_teaser" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_blog_teaser" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_blog_teaser" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_blog_teaser" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_cta_links" DROP COLUMN "link_label";
  ALTER TABLE "services_blocks_cta" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_cta" DROP COLUMN "text";
  ALTER TABLE "services_blocks_contact_start_project_types" DROP COLUMN "label";
  ALTER TABLE "services_blocks_contact_start_faqs" DROP COLUMN "question";
  ALTER TABLE "services_blocks_contact_start_faqs" DROP COLUMN "answer";
  ALTER TABLE "services_blocks_contact_start" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_contact_start" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_contact_start" DROP COLUMN "greeting";
  ALTER TABLE "services_blocks_contact_start" DROP COLUMN "signoff";
  ALTER TABLE "services_blocks_contact_start" DROP COLUMN "direct_message";
  ALTER TABLE "services_blocks_contact_start" DROP COLUMN "faq_heading";
  ALTER TABLE "services_blocks_contact_form" DROP COLUMN "eyebrow";
  ALTER TABLE "services_blocks_contact_form" DROP COLUMN "heading";
  ALTER TABLE "services_blocks_contact_form" DROP COLUMN "intro";
  ALTER TABLE "services_blocks_contact_form" DROP COLUMN "submit_label";
  ALTER TABLE "services_blocks_contact_form" DROP COLUMN "success_message";
  ALTER TABLE "services" DROP COLUMN "title";
  ALTER TABLE "services" DROP COLUMN "excerpt";
  ALTER TABLE "services" DROP COLUMN "pricing_price_note";
  ALTER TABLE "services" DROP COLUMN "pricing_badge";
  ALTER TABLE "services" DROP COLUMN "pricing_purpose";
  ALTER TABLE "services" DROP COLUMN "pricing_ideal_for";
  ALTER TABLE "services" DROP COLUMN "menu_heading";
  ALTER TABLE "services" DROP COLUMN "menu_text";
  ALTER TABLE "services" DROP COLUMN "menu_cta_label";
  ALTER TABLE "services" DROP COLUMN "menu_contact_type";
  ALTER TABLE "services" DROP COLUMN "content";
  ALTER TABLE "services" DROP COLUMN "meta_title";
  ALTER TABLE "services" DROP COLUMN "meta_image_id";
  ALTER TABLE "services" DROP COLUMN "meta_description";
  ALTER TABLE "_services_v_version_pricing_niches" DROP COLUMN "text";
  ALTER TABLE "_services_v_version_pricing_process" DROP COLUMN "text";
  ALTER TABLE "_services_v_version_pricing_included" DROP COLUMN "text";
  ALTER TABLE "_services_v_version_menu_capabilities" DROP COLUMN "text";
  ALTER TABLE "_services_v_version_features" DROP COLUMN "title";
  ALTER TABLE "_services_v_version_features" DROP COLUMN "description";
  ALTER TABLE "_services_v_blocks_hero_links" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_hero_bubbles" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_hero_highlights" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "subheading";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "grow_word";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "signature_text";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "proof_value";
  ALTER TABLE "_services_v_blocks_hero" DROP COLUMN "proof_label";
  ALTER TABLE "_services_v_blocks_manifesto_lines" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_manifesto_index" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_manifesto" DROP COLUMN "question";
  ALTER TABLE "_services_v_blocks_manifesto" DROP COLUMN "approach";
  ALTER TABLE "_services_v_blocks_manifesto" DROP COLUMN "person_name";
  ALTER TABLE "_services_v_blocks_manifesto" DROP COLUMN "person_role";
  ALTER TABLE "_services_v_blocks_manifesto" DROP COLUMN "person_text";
  ALTER TABLE "_services_v_blocks_work_rail" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_work_rail" DROP COLUMN "closing_title";
  ALTER TABLE "_services_v_blocks_work_rail" DROP COLUMN "closing_link_label";
  ALTER TABLE "_services_v_blocks_service_stack_cards" DROP COLUMN "label";
  ALTER TABLE "_services_v_blocks_service_stack_cards" DROP COLUMN "title";
  ALTER TABLE "_services_v_blocks_service_stack_cards" DROP COLUMN "description";
  ALTER TABLE "_services_v_blocks_service_stack_cards" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_service_stack" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_service_menu" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_service_menu" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_service_menu" DROP COLUMN "note";
  ALTER TABLE "_services_v_blocks_service_menu" DROP COLUMN "proof_lead";
  ALTER TABLE "_services_v_blocks_service_menu" DROP COLUMN "proof_label";
  ALTER TABLE "_services_v_blocks_statement" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_statement" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_statement" DROP COLUMN "cta_label";
  ALTER TABLE "_services_v_blocks_statement" DROP COLUMN "cta_note";
  ALTER TABLE "_services_v_blocks_quote_rotator" DROP COLUMN "label";
  ALTER TABLE "_services_v_blocks_project_stories_stories" DROP COLUMN "label";
  ALTER TABLE "_services_v_blocks_project_stories_stories" DROP COLUMN "headline";
  ALTER TABLE "_services_v_blocks_project_stories_stories" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_project_stories_stories" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_project_stories" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_project_stories" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_project_stories" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_capabilities_items" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_capabilities" DROP COLUMN "statement";
  ALTER TABLE "_services_v_blocks_capabilities" DROP COLUMN "note";
  ALTER TABLE "_services_v_blocks_capabilities" DROP COLUMN "closing";
  ALTER TABLE "_services_v_blocks_capabilities" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "_services_v_blocks_image_text_links" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "_services_v_blocks_founder_links" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_founder" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_founder" DROP COLUMN "quote";
  ALTER TABLE "_services_v_blocks_founder" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_founder" DROP COLUMN "signature_text";
  ALTER TABLE "_services_v_blocks_founder" DROP COLUMN "name";
  ALTER TABLE "_services_v_blocks_founder" DROP COLUMN "role";
  ALTER TABLE "_services_v_blocks_device_showcase_bullets" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_device_showcase_links" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_device_showcase" DROP COLUMN "badge";
  ALTER TABLE "_services_v_blocks_device_showcase" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_device_showcase" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_device_showcase" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_services_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_services_grid" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_services_grid" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_pricing" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_pricing" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_pricing" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_pricing" DROP COLUMN "cta_label";
  ALTER TABLE "_services_v_blocks_pricing" DROP COLUMN "note";
  ALTER TABLE "_services_v_blocks_feature_grid_items" DROP COLUMN "title";
  ALTER TABLE "_services_v_blocks_feature_grid_items" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_feature_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_feature_grid" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_feature_grid" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_project_gallery" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_project_gallery" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_projects_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_projects_grid" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_projects_grid" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_projects_grid" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_process_steps_steps" DROP COLUMN "title";
  ALTER TABLE "_services_v_blocks_process_steps_steps" DROP COLUMN "description";
  ALTER TABLE "_services_v_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_process_steps" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_process_steps" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_process_steps" DROP COLUMN "outro_question";
  ALTER TABLE "_services_v_blocks_process_steps" DROP COLUMN "outro_words";
  ALTER TABLE "_services_v_blocks_process_steps" DROP COLUMN "outro_note";
  ALTER TABLE "_services_v_blocks_stats_items" DROP COLUMN "value";
  ALTER TABLE "_services_v_blocks_stats_items" DROP COLUMN "label";
  ALTER TABLE "_services_v_blocks_stats" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_stats" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_stats" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_testimonials" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_testimonials" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_testimonials" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_faq" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_faq" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_faq" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_logo_cloud" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_blog_teaser" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_blog_teaser" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_blog_teaser" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_blog_teaser" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_cta_links" DROP COLUMN "link_label";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_cta" DROP COLUMN "text";
  ALTER TABLE "_services_v_blocks_contact_start_project_types" DROP COLUMN "label";
  ALTER TABLE "_services_v_blocks_contact_start_faqs" DROP COLUMN "question";
  ALTER TABLE "_services_v_blocks_contact_start_faqs" DROP COLUMN "answer";
  ALTER TABLE "_services_v_blocks_contact_start" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_contact_start" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_contact_start" DROP COLUMN "greeting";
  ALTER TABLE "_services_v_blocks_contact_start" DROP COLUMN "signoff";
  ALTER TABLE "_services_v_blocks_contact_start" DROP COLUMN "direct_message";
  ALTER TABLE "_services_v_blocks_contact_start" DROP COLUMN "faq_heading";
  ALTER TABLE "_services_v_blocks_contact_form" DROP COLUMN "eyebrow";
  ALTER TABLE "_services_v_blocks_contact_form" DROP COLUMN "heading";
  ALTER TABLE "_services_v_blocks_contact_form" DROP COLUMN "intro";
  ALTER TABLE "_services_v_blocks_contact_form" DROP COLUMN "submit_label";
  ALTER TABLE "_services_v_blocks_contact_form" DROP COLUMN "success_message";
  ALTER TABLE "_services_v" DROP COLUMN "version_title";
  ALTER TABLE "_services_v" DROP COLUMN "version_excerpt";
  ALTER TABLE "_services_v" DROP COLUMN "version_pricing_price_note";
  ALTER TABLE "_services_v" DROP COLUMN "version_pricing_badge";
  ALTER TABLE "_services_v" DROP COLUMN "version_pricing_purpose";
  ALTER TABLE "_services_v" DROP COLUMN "version_pricing_ideal_for";
  ALTER TABLE "_services_v" DROP COLUMN "version_menu_heading";
  ALTER TABLE "_services_v" DROP COLUMN "version_menu_text";
  ALTER TABLE "_services_v" DROP COLUMN "version_menu_cta_label";
  ALTER TABLE "_services_v" DROP COLUMN "version_menu_contact_type";
  ALTER TABLE "_services_v" DROP COLUMN "version_content";
  ALTER TABLE "_services_v" DROP COLUMN "version_meta_title";
  ALTER TABLE "_services_v" DROP COLUMN "version_meta_image_id";
  ALTER TABLE "_services_v" DROP COLUMN "version_meta_description";
  ALTER TABLE "projects_details" DROP COLUMN "title";
  ALTER TABLE "projects_details" DROP COLUMN "text";
  ALTER TABLE "projects_results" DROP COLUMN "value";
  ALTER TABLE "projects_results" DROP COLUMN "label";
  ALTER TABLE "projects_blocks_hero_links" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_hero_bubbles" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_hero_highlights" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "subheading";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "grow_word";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "signature_text";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "proof_value";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "proof_label";
  ALTER TABLE "projects_blocks_manifesto_lines" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_manifesto_index" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_manifesto" DROP COLUMN "question";
  ALTER TABLE "projects_blocks_manifesto" DROP COLUMN "approach";
  ALTER TABLE "projects_blocks_manifesto" DROP COLUMN "person_name";
  ALTER TABLE "projects_blocks_manifesto" DROP COLUMN "person_role";
  ALTER TABLE "projects_blocks_manifesto" DROP COLUMN "person_text";
  ALTER TABLE "projects_blocks_work_rail" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_work_rail" DROP COLUMN "closing_title";
  ALTER TABLE "projects_blocks_work_rail" DROP COLUMN "closing_link_label";
  ALTER TABLE "projects_blocks_service_stack_cards" DROP COLUMN "label";
  ALTER TABLE "projects_blocks_service_stack_cards" DROP COLUMN "title";
  ALTER TABLE "projects_blocks_service_stack_cards" DROP COLUMN "description";
  ALTER TABLE "projects_blocks_service_stack_cards" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_service_stack" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_service_menu" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_service_menu" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_service_menu" DROP COLUMN "note";
  ALTER TABLE "projects_blocks_service_menu" DROP COLUMN "proof_lead";
  ALTER TABLE "projects_blocks_service_menu" DROP COLUMN "proof_label";
  ALTER TABLE "projects_blocks_statement" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_statement" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_statement" DROP COLUMN "cta_label";
  ALTER TABLE "projects_blocks_statement" DROP COLUMN "cta_note";
  ALTER TABLE "projects_blocks_quote_rotator" DROP COLUMN "label";
  ALTER TABLE "projects_blocks_project_stories_stories" DROP COLUMN "label";
  ALTER TABLE "projects_blocks_project_stories_stories" DROP COLUMN "headline";
  ALTER TABLE "projects_blocks_project_stories_stories" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_project_stories_stories" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_project_stories" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_project_stories" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_project_stories" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_capabilities_items" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_capabilities" DROP COLUMN "statement";
  ALTER TABLE "projects_blocks_capabilities" DROP COLUMN "note";
  ALTER TABLE "projects_blocks_capabilities" DROP COLUMN "closing";
  ALTER TABLE "projects_blocks_capabilities" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "projects_blocks_image_text_links" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "projects_blocks_founder_links" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_founder" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_founder" DROP COLUMN "quote";
  ALTER TABLE "projects_blocks_founder" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_founder" DROP COLUMN "signature_text";
  ALTER TABLE "projects_blocks_founder" DROP COLUMN "name";
  ALTER TABLE "projects_blocks_founder" DROP COLUMN "role";
  ALTER TABLE "projects_blocks_device_showcase_bullets" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_device_showcase_links" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_device_showcase" DROP COLUMN "badge";
  ALTER TABLE "projects_blocks_device_showcase" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_device_showcase" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_device_showcase" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_services_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_services_grid" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_services_grid" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_pricing" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_pricing" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_pricing" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_pricing" DROP COLUMN "cta_label";
  ALTER TABLE "projects_blocks_pricing" DROP COLUMN "note";
  ALTER TABLE "projects_blocks_feature_grid_items" DROP COLUMN "title";
  ALTER TABLE "projects_blocks_feature_grid_items" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_feature_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_feature_grid" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_feature_grid" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_project_gallery" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_project_gallery" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_projects_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_projects_grid" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_projects_grid" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_projects_grid" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_process_steps_steps" DROP COLUMN "title";
  ALTER TABLE "projects_blocks_process_steps_steps" DROP COLUMN "description";
  ALTER TABLE "projects_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_process_steps" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_process_steps" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_process_steps" DROP COLUMN "outro_question";
  ALTER TABLE "projects_blocks_process_steps" DROP COLUMN "outro_words";
  ALTER TABLE "projects_blocks_process_steps" DROP COLUMN "outro_note";
  ALTER TABLE "projects_blocks_stats_items" DROP COLUMN "value";
  ALTER TABLE "projects_blocks_stats_items" DROP COLUMN "label";
  ALTER TABLE "projects_blocks_stats" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_stats" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_stats" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_testimonials" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_testimonials" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_testimonials" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_faq" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_faq" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_faq" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_logo_cloud" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_blog_teaser" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_blog_teaser" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_blog_teaser" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_blog_teaser" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_cta_links" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_cta" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_cta" DROP COLUMN "text";
  ALTER TABLE "projects_blocks_contact_start_project_types" DROP COLUMN "label";
  ALTER TABLE "projects_blocks_contact_start_faqs" DROP COLUMN "question";
  ALTER TABLE "projects_blocks_contact_start_faqs" DROP COLUMN "answer";
  ALTER TABLE "projects_blocks_contact_start" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_contact_start" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_contact_start" DROP COLUMN "greeting";
  ALTER TABLE "projects_blocks_contact_start" DROP COLUMN "signoff";
  ALTER TABLE "projects_blocks_contact_start" DROP COLUMN "direct_message";
  ALTER TABLE "projects_blocks_contact_start" DROP COLUMN "faq_heading";
  ALTER TABLE "projects_blocks_contact_form" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_contact_form" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_contact_form" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_contact_form" DROP COLUMN "submit_label";
  ALTER TABLE "projects_blocks_contact_form" DROP COLUMN "success_message";
  ALTER TABLE "projects" DROP COLUMN "title";
  ALTER TABLE "projects" DROP COLUMN "client";
  ALTER TABLE "projects" DROP COLUMN "excerpt";
  ALTER TABLE "projects" DROP COLUMN "need";
  ALTER TABLE "projects" DROP COLUMN "answer";
  ALTER TABLE "projects" DROP COLUMN "mobile_note";
  ALTER TABLE "projects" DROP COLUMN "challenge";
  ALTER TABLE "projects" DROP COLUMN "solution";
  ALTER TABLE "projects" DROP COLUMN "meta_title";
  ALTER TABLE "projects" DROP COLUMN "meta_image_id";
  ALTER TABLE "projects" DROP COLUMN "meta_description";
  ALTER TABLE "_projects_v_version_details" DROP COLUMN "title";
  ALTER TABLE "_projects_v_version_details" DROP COLUMN "text";
  ALTER TABLE "_projects_v_version_results" DROP COLUMN "value";
  ALTER TABLE "_projects_v_version_results" DROP COLUMN "label";
  ALTER TABLE "_projects_v_blocks_hero_links" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_hero_bubbles" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_hero_highlights" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "subheading";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "grow_word";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "signature_text";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "proof_value";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "proof_label";
  ALTER TABLE "_projects_v_blocks_manifesto_lines" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_manifesto_index" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_manifesto" DROP COLUMN "question";
  ALTER TABLE "_projects_v_blocks_manifesto" DROP COLUMN "approach";
  ALTER TABLE "_projects_v_blocks_manifesto" DROP COLUMN "person_name";
  ALTER TABLE "_projects_v_blocks_manifesto" DROP COLUMN "person_role";
  ALTER TABLE "_projects_v_blocks_manifesto" DROP COLUMN "person_text";
  ALTER TABLE "_projects_v_blocks_work_rail" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_work_rail" DROP COLUMN "closing_title";
  ALTER TABLE "_projects_v_blocks_work_rail" DROP COLUMN "closing_link_label";
  ALTER TABLE "_projects_v_blocks_service_stack_cards" DROP COLUMN "label";
  ALTER TABLE "_projects_v_blocks_service_stack_cards" DROP COLUMN "title";
  ALTER TABLE "_projects_v_blocks_service_stack_cards" DROP COLUMN "description";
  ALTER TABLE "_projects_v_blocks_service_stack_cards" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_service_stack" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_service_menu" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_service_menu" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_service_menu" DROP COLUMN "note";
  ALTER TABLE "_projects_v_blocks_service_menu" DROP COLUMN "proof_lead";
  ALTER TABLE "_projects_v_blocks_service_menu" DROP COLUMN "proof_label";
  ALTER TABLE "_projects_v_blocks_statement" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_statement" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_statement" DROP COLUMN "cta_label";
  ALTER TABLE "_projects_v_blocks_statement" DROP COLUMN "cta_note";
  ALTER TABLE "_projects_v_blocks_quote_rotator" DROP COLUMN "label";
  ALTER TABLE "_projects_v_blocks_project_stories_stories" DROP COLUMN "label";
  ALTER TABLE "_projects_v_blocks_project_stories_stories" DROP COLUMN "headline";
  ALTER TABLE "_projects_v_blocks_project_stories_stories" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_project_stories_stories" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_project_stories" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_project_stories" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_project_stories" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_capabilities_items" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_capabilities" DROP COLUMN "statement";
  ALTER TABLE "_projects_v_blocks_capabilities" DROP COLUMN "note";
  ALTER TABLE "_projects_v_blocks_capabilities" DROP COLUMN "closing";
  ALTER TABLE "_projects_v_blocks_capabilities" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_rich_text" DROP COLUMN "content";
  ALTER TABLE "_projects_v_blocks_image_text_links" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_image_text" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_image_text" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_image_text" DROP COLUMN "content";
  ALTER TABLE "_projects_v_blocks_founder_links" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_founder" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_founder" DROP COLUMN "quote";
  ALTER TABLE "_projects_v_blocks_founder" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_founder" DROP COLUMN "signature_text";
  ALTER TABLE "_projects_v_blocks_founder" DROP COLUMN "name";
  ALTER TABLE "_projects_v_blocks_founder" DROP COLUMN "role";
  ALTER TABLE "_projects_v_blocks_device_showcase_bullets" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_device_showcase_links" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_device_showcase" DROP COLUMN "badge";
  ALTER TABLE "_projects_v_blocks_device_showcase" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_device_showcase" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_device_showcase" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_services_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_services_grid" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_services_grid" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_pricing" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_pricing" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_pricing" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_pricing" DROP COLUMN "cta_label";
  ALTER TABLE "_projects_v_blocks_pricing" DROP COLUMN "note";
  ALTER TABLE "_projects_v_blocks_feature_grid_items" DROP COLUMN "title";
  ALTER TABLE "_projects_v_blocks_feature_grid_items" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_feature_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_feature_grid" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_feature_grid" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_project_gallery" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_project_gallery" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_projects_grid" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_projects_grid" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_projects_grid" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_projects_grid" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_process_steps_steps" DROP COLUMN "title";
  ALTER TABLE "_projects_v_blocks_process_steps_steps" DROP COLUMN "description";
  ALTER TABLE "_projects_v_blocks_process_steps" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_process_steps" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_process_steps" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_process_steps" DROP COLUMN "outro_question";
  ALTER TABLE "_projects_v_blocks_process_steps" DROP COLUMN "outro_words";
  ALTER TABLE "_projects_v_blocks_process_steps" DROP COLUMN "outro_note";
  ALTER TABLE "_projects_v_blocks_stats_items" DROP COLUMN "value";
  ALTER TABLE "_projects_v_blocks_stats_items" DROP COLUMN "label";
  ALTER TABLE "_projects_v_blocks_stats" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_stats" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_stats" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_testimonials" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_testimonials" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_testimonials" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_faq" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_faq" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_faq" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_logo_cloud" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_blog_teaser" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_blog_teaser" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_blog_teaser" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_blog_teaser" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_cta_links" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_cta" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_cta" DROP COLUMN "text";
  ALTER TABLE "_projects_v_blocks_contact_start_project_types" DROP COLUMN "label";
  ALTER TABLE "_projects_v_blocks_contact_start_faqs" DROP COLUMN "question";
  ALTER TABLE "_projects_v_blocks_contact_start_faqs" DROP COLUMN "answer";
  ALTER TABLE "_projects_v_blocks_contact_start" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_contact_start" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_contact_start" DROP COLUMN "greeting";
  ALTER TABLE "_projects_v_blocks_contact_start" DROP COLUMN "signoff";
  ALTER TABLE "_projects_v_blocks_contact_start" DROP COLUMN "direct_message";
  ALTER TABLE "_projects_v_blocks_contact_start" DROP COLUMN "faq_heading";
  ALTER TABLE "_projects_v_blocks_contact_form" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_contact_form" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_contact_form" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_contact_form" DROP COLUMN "submit_label";
  ALTER TABLE "_projects_v_blocks_contact_form" DROP COLUMN "success_message";
  ALTER TABLE "_projects_v" DROP COLUMN "version_title";
  ALTER TABLE "_projects_v" DROP COLUMN "version_client";
  ALTER TABLE "_projects_v" DROP COLUMN "version_excerpt";
  ALTER TABLE "_projects_v" DROP COLUMN "version_need";
  ALTER TABLE "_projects_v" DROP COLUMN "version_answer";
  ALTER TABLE "_projects_v" DROP COLUMN "version_mobile_note";
  ALTER TABLE "_projects_v" DROP COLUMN "version_challenge";
  ALTER TABLE "_projects_v" DROP COLUMN "version_solution";
  ALTER TABLE "_projects_v" DROP COLUMN "version_meta_title";
  ALTER TABLE "_projects_v" DROP COLUMN "version_meta_image_id";
  ALTER TABLE "_projects_v" DROP COLUMN "version_meta_description";
  ALTER TABLE "posts" DROP COLUMN "title";
  ALTER TABLE "posts" DROP COLUMN "excerpt";
  ALTER TABLE "posts" DROP COLUMN "content";
  ALTER TABLE "posts" DROP COLUMN "meta_title";
  ALTER TABLE "posts" DROP COLUMN "meta_image_id";
  ALTER TABLE "posts" DROP COLUMN "meta_description";
  ALTER TABLE "_posts_v" DROP COLUMN "version_title";
  ALTER TABLE "_posts_v" DROP COLUMN "version_excerpt";
  ALTER TABLE "_posts_v" DROP COLUMN "version_content";
  ALTER TABLE "_posts_v" DROP COLUMN "version_meta_title";
  ALTER TABLE "_posts_v" DROP COLUMN "version_meta_image_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_meta_description";
  ALTER TABLE "categories" DROP COLUMN "title";
  ALTER TABLE "testimonials" DROP COLUMN "quote";
  ALTER TABLE "testimonials" DROP COLUMN "name";
  ALTER TABLE "testimonials" DROP COLUMN "role";
  ALTER TABLE "testimonials" DROP COLUMN "company";
  ALTER TABLE "faqs" DROP COLUMN "question";
  ALTER TABLE "faqs" DROP COLUMN "answer";
  ALTER TABLE "clients" DROP COLUMN "name";
  ALTER TABLE "media" DROP COLUMN "alt";
  ALTER TABLE "media" DROP COLUMN "caption";
  ALTER TABLE "header_nav_items_children" DROP COLUMN "link_label";
  ALTER TABLE "header_nav_items" DROP COLUMN "link_label";
  ALTER TABLE "header" DROP COLUMN "cta_label";
  ALTER TABLE "footer_columns_links" DROP COLUMN "link_label";
  ALTER TABLE "footer_columns" DROP COLUMN "title";
  ALTER TABLE "footer_bottom_links" DROP COLUMN "link_label";
  ALTER TABLE "footer" DROP COLUMN "about";
  ALTER TABLE "footer" DROP COLUMN "copyright";
  ALTER TABLE "site_settings" DROP COLUMN "tagline";
  ALTER TABLE "site_settings" DROP COLUMN "contact_whatsapp_message";
  ALTER TABLE "site_settings" DROP COLUMN "contact_address";
  ALTER TABLE "site_settings" DROP COLUMN "contact_hours";
  ALTER TABLE "site_settings" DROP COLUMN "seo_title_template";
  ALTER TABLE "site_settings" DROP COLUMN "seo_default_description";`)
}

/** Going back would drop every translation, so it is done from a database backup instead. */
export async function down(): Promise<void> {
  throw new Error('The localization migration cannot be reverted: restore the database backup taken before it.')
}
