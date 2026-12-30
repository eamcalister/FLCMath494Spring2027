var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter",
  "level": "1",
  "url": "frontmatter.html",
  "type": "Front Matter",
  "number": "",
  "title": "Front Matter",
  "body": "  Mathematics Department Fort Lewis College  Last Updated:       "
},
{
  "id": "Assisted-Theorems",
  "level": "1",
  "url": "Assisted-Theorems.html",
  "type": "Worksheet",
  "number": "",
  "title": "Activity Title",
  "body": " Activity Title   Pick two results from the following list.      Theorem If is defined by , with , then is a bijection with inverse .       Theorem For any , if and only if or .       Theorem If is defined by , with , then the unique minimum value of is .       Theorem There exist infinitely many prime numbers that are congruent to modulo .       Theorem If are strictly increasing, then is strictly increasing.       Theorem For all integers , is divisible by .       Theorem For any integer , is even if and only if is even.       Theorem If is differentiable and for all , then is constant.       Theorem Every closed subset of a compact toplogical space is compact.    For each of the results you selected:    Write a proof of the result. You may look up the result in a textbook or online, but you must write the proof in your own words, cite any sources you used, and give explicit statements of any results you use in your proof.    Formalize your proof in Lean. You may use use an LLM to help construct the Lean code, but the Lean formalization must be faithful to the proof you wrote in part (a). You must also provide a brief explanation of how your Lean code corresponds to the steps in your proof.    Write a reflection on the process of formalizing your proof in Lean. What was easy, what was difficult, and what additional information did you learn about the theorem? Also, specifically write down the results from Lean's mathlib that you used in your formalization, and explain how they were used in your proof.    "
},
{
  "id": "Assisted-Theorems-3",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-3",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "   Theorem If is defined by , with , then is a bijection with inverse .   "
},
{
  "id": "Assisted-Theorems-4",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-4",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "   Theorem For any , if and only if or .   "
},
{
  "id": "Assisted-Theorems-5",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-5",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "   Theorem If is defined by , with , then the unique minimum value of is .   "
},
{
  "id": "Assisted-Theorems-6",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-6",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "   Theorem There exist infinitely many prime numbers that are congruent to modulo .   "
},
{
  "id": "Assisted-Theorems-7",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-7",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "   Theorem If are strictly increasing, then is strictly increasing.   "
},
{
  "id": "Assisted-Theorems-8",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-8",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "   Theorem For all integers , is divisible by .   "
},
{
  "id": "Assisted-Theorems-9",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-9",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "   Theorem For any integer , is even if and only if is even.   "
},
{
  "id": "Assisted-Theorems-10",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-10",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "   Theorem If is differentiable and for all , then is constant.   "
},
{
  "id": "Assisted-Theorems-11",
  "level": "2",
  "url": "Assisted-Theorems.html#Assisted-Theorems-11",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "   Theorem Every closed subset of a compact toplogical space is compact.   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
