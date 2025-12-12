# Archive Folder

## 📦 Purpose

This folder contains archived files that are no longer actively used in the project but are kept for reference and historical purposes.

---

## 📁 Contents

### old-lessons/
Contains old lesson files that were replaced by the CPA (Concrete-Pictorial-Abstract) versions.

**Archived:** December 12, 2024

**Files:** 31 old lesson files
- Grade 1-5 old module files (non-CPA versions)
- Enhanced lesson files (superseded by CPA versions)
- Template and sample files
- Complete lesson collections

---

## 🔄 Migration History

### Phase 1: Initial Lessons
- Created basic lesson structure
- Simple exercise format
- Limited CPA progression

### Phase 2: Enhanced Lessons
- Added more exercise types
- Improved content quality
- Better bilingual support

### Phase 3: CPA Standardization (Current)
- Full CPA methodology implementation
- Standardized 2-2-2-1-1 distribution
- Consistent XP allocation (120 per lesson)
- Complete bilingual support
- Production-ready quality

---

## 📊 What Changed

### Old Format → CPA Format

**Old Lessons:**
- Variable exercise counts
- Inconsistent difficulty progression
- Mixed XP values
- Less structured CPA approach

**CPA Lessons (Current):**
- ✅ Exactly 8 exercises per lesson
- ✅ 2-2-2-1-1 distribution (2 Concrete, 2 Pictorial, 2 Abstract, 1 Word Problem, 1 Review)
- ✅ Consistent XP (120 per lesson, 960 per module, 4,800 per grade)
- ✅ Clear CPA progression
- ✅ Full bilingual support (English/Vietnamese)

---

## 🗂️ File Mapping

### Active Files (Current)
Located in `data/lessons/`:
- `grade1-module1-cpa.ts` through `grade1-module5-cpa.ts`
- `grade2-module1-cpa.ts` through `grade2-module5-cpa.ts`
- `grade3-module1-cpa.ts` through `grade3-module5-cpa.ts`
- `grade4-module1-cpa.ts` through `grade4-module5-cpa.ts`
- `grade5-module1-cpa.ts` through `grade5-module5-cpa.ts`

### Archived Files (Old)
Located in `archive/old-lessons/`:
- All non-CPA versions
- Enhanced versions
- Template files
- Sample files

---

## ⚠️ Important Notes

### Do NOT Use Archived Files
- These files are for reference only
- They do not follow current standards
- They may have outdated structures
- Use CPA versions for all development

### Why Keep Them?
- Historical reference
- Migration documentation
- Backup in case of issues
- Learning from evolution

---

## 🔍 Finding Old Content

If you need to reference old lesson content:

1. Check `archive/old-lessons/` folder
2. Look for the corresponding grade and module
3. Compare with current CPA version
4. Note the differences

---

## 🚀 Current Standards

All active lessons follow these standards:

### Structure
- 8 lessons per module
- 5 modules per grade
- 8 exercises per lesson

### CPA Distribution (2-2-2-1-1)
- Exercises 1-2: CONCRETE (Easy) - 10 XP each
- Exercises 3-4: PICTORIAL (Medium) - 15 XP each
- Exercises 5-6: ABSTRACT (Medium) - 15 XP each
- Exercise 7: WORD PROBLEM (Hard) - 20 XP
- Exercise 8: REVIEW/MATCHING (Hard) - 20 XP

### Quality Standards
- ✅ Full bilingual support
- ✅ Clear explanations
- ✅ Real-world contexts
- ✅ Proper difficulty progression
- ✅ Engaging content

---

## 📝 Restoration

If you need to restore an archived file:

```bash
# Copy from archive back to data/lessons
cp archive/old-lessons/[filename] data/lessons/[filename]
```

**Warning:** Only restore if absolutely necessary and you understand the implications.

---

## 🗑️ Deletion Policy

**Do NOT delete archived files without:**
1. Team approval
2. Verification that content is no longer needed
3. Backup of the archive folder
4. Documentation of what was deleted

**Recommended:** Keep archives for at least 6 months after migration.

---

## 📞 Questions?

If you have questions about archived files:
1. Check migration documentation
2. Review `COMPLETE_CURRICULUM_TEST_RESULTS.md`
3. See `FINAL_TESTING_SUMMARY.md`
4. Contact the development team

---

**Archive Created:** December 12, 2024  
**Total Files Archived:** 31  
**Status:** Preserved for reference
