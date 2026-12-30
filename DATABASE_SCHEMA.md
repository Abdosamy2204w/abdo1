# DATABASE SCHEMA
# قاعدة بيانات منصة المعامل الافتراضية

## 1. Database Technology
استخدام Supabase مع PostgreSQL لإدارة البيانات.

## 2. Users
جدول المستخدمين ويحتوي على:
- id
- full_name
- email
- avatar
- education_level
- preferred_language
- created_at

## 3. Student Profiles
بيانات الطالب التعليمية:
- id
- user_id
- school_or_university
- grade
- total_points
- current_level
- created_at

## 4. Laboratories
جدول المعامل:
- id
- name_ar
- name_en
- description
- icon
- category
- is_active

## 5. Experiments
جدول التجارب:
- id
- laboratory_id
- title_ar
- title_en
- description
- difficulty
- estimated_duration
- simulation_type
- learning_objectives
- is_published

## 6. Experiment Attempts
محاولات الطالب:
- id
- student_id
- experiment_id
- started_at
- completed_at
- status
- result_data
- score

## 7. Quizzes
جدول الاختبارات:
- id
- experiment_id
- title
- description
- total_questions
- passing_score

## 8. Questions
الأسئلة:
- id
- quiz_id
- question_text
- question_type
- options
- correct_answer
- explanation
- points

## 9. Quiz Attempts
نتائج الاختبارات:
- id
- student_id
- quiz_id
- score
- answers
- completed_at

## 10. Achievements
الإنجازات:
- id
- name
- description
- icon
- points

## 11. Student Achievements
إنجازات الطلاب:
- id
- student_id
- achievement_id
- earned_at

## 12. Favorites
التجارب المحفوظة:
- id
- student_id
- experiment_id
- created_at

## 13. AI Conversations
محادثات المساعد الذكي:
- id
- student_id
- message
- response
- created_at

## 14. Security Requirements

- استخدام Supabase Authentication.
- تفعيل Row Level Security (RLS).
- الطالب يستطيع مشاهدة بياناته فقط.
- منع الطلاب من تعديل نتائجهم بأنفسهم.
- صلاحيات منفصلة للمديرين.
- عدم تخزين كلمات المرور كنص عادي.
- حماية مفاتيح API في الخادم.
- التحقق من صلاحيات كل عملية.

## 15. Scalability

تصميم قاعدة البيانات بحيث تسمح بإضافة:
- معامل جديدة.
- تجارب جديدة.
- تخصصات جامعية.
- مراحل تعليمية مختلفة.
- أنواع اختبارات جديدة.