-- Idempotently add the eight YouTube sources supplied for the free public library.
-- Titles/descriptions are clearly marked placeholders because metadata could not be independently verified.
-- Run after supabase/schema.sql. Admins can edit all rows from /admin.
-- If a matching YouTube row already exists, fill any blank placeholder fields and make it public
-- without overwriting nonblank admin edits or a custom thumbnail.
with submitted(video_id, position, lesson_number) as (
  values
    ('Q9xxS2uED2g', 10, '01'),
    ('1G1liP9JQdU', 11, '02'),
    ('H7N6jnJfkRM', 12, '03'),
    ('hQcU-5-Nyrw', 13, '04'),
    ('gnjiuWZ3xJE', 14, '05'),
    ('aXMBPTVabi4', 15, '06'),
    ('1Gfms_eUA_U', 16, '07'),
    ('yFm8NnyFPh4', 17, '08')
), lesson_copy as (
  select video_id, position, lesson_number,
    'Trading Lesson ' || lesson_number as title,
    'درس تداول ' || lesson_number as title_ar,
    'Placeholder: review this video and replace this description with verified lesson details.' as description,
    'نص مؤقت: راجع الفيديو واستبدل هذا الوصف بتفاصيل تعليمية تم التحقق منها.' as description_ar
  from submitted
)
update public.lessons existing set
  title=coalesce(nullif(btrim(existing.title),''),lesson_copy.title),
  title_ar=coalesce(nullif(btrim(existing.title_ar),''),lesson_copy.title_ar),
  description=coalesce(nullif(btrim(existing.description),''),lesson_copy.description),
  description_ar=coalesce(nullif(btrim(existing.description_ar),''),lesson_copy.description_ar),
  category=coalesce(nullif(btrim(existing.category),''),'general'),
  category_ar=coalesce(nullif(btrim(existing.category_ar),''),'تعليم تداول عام'),
  video_url=null,
  published=true
from lesson_copy
where existing.video_provider='youtube' and existing.video_id=lesson_copy.video_id;

with submitted(video_id, position, lesson_number) as (
  values
    ('Q9xxS2uED2g', 10, '01'),
    ('1G1liP9JQdU', 11, '02'),
    ('H7N6jnJfkRM', 12, '03'),
    ('hQcU-5-Nyrw', 13, '04'),
    ('gnjiuWZ3xJE', 14, '05'),
    ('aXMBPTVabi4', 15, '06'),
    ('1Gfms_eUA_U', 16, '07'),
    ('yFm8NnyFPh4', 17, '08')
), lesson_copy as (
  select video_id, position, lesson_number,
    'Trading Lesson ' || lesson_number as title,
    'درس تداول ' || lesson_number as title_ar,
    'Placeholder: review this video and replace this description with verified lesson details.' as description,
    'نص مؤقت: راجع الفيديو واستبدل هذا الوصف بتفاصيل تعليمية تم التحقق منها.' as description_ar
  from submitted
)
insert into public.lessons (
  title, title_ar, description, description_ar,
  category, category_ar, duration, video_provider, video_id, video_url,
  thumbnail_url, position, published
)
select
  lesson_copy.title, lesson_copy.title_ar, lesson_copy.description, lesson_copy.description_ar,
  'general', 'تعليم تداول عام', '—', 'youtube', lesson_copy.video_id, null,
  null, lesson_copy.position, true
from lesson_copy
where not exists (
  select 1 from public.lessons existing
  where existing.video_provider = 'youtube'
    and existing.video_id = lesson_copy.video_id
);
