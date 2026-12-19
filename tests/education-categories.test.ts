import test from 'node:test';
import assert from 'node:assert/strict';
import { educationCategories, educationCategoryBySlug } from '../src/lib/education-categories.ts';

test('all fourteen educational topics have unique routes, bilingual paths, and valid quizzes', () => {
  assert.equal(educationCategories.length, 14);
  assert.equal(new Set(educationCategories.map((item) => item.slug)).size, 14);
  for (const category of educationCategories) {
    assert.equal(educationCategoryBySlug[category.slug], category);
    assert.ok(category.label.en && category.label.ar);
    assert.ok(category.description.en && category.description.ar);
    assert.ok(category.levels.beginner.en && category.levels.beginner.ar);
    assert.ok(category.levels.intermediate.en && category.levels.intermediate.ar);
    assert.ok(category.levels.advanced.en && category.levels.advanced.ar);
    assert.ok(category.quiz.choices.length >= 2);
    assert.ok(category.quiz.answer >= 0 && category.quiz.answer < category.quiz.choices.length);
    assert.ok(category.quiz.explanation.en && category.quiz.explanation.ar);
  }
});
