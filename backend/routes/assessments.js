import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import AssessmentResult from '../models/AssessmentResult.js';
const router = Router();
const questions = [
 {id:'q1',topic:'Java',q:'Which keyword is used to inherit a class in Java?',options:['implements','extends','inherits','super'],a:1,e:'extends is used when a class inherits another class.'},
 {id:'q2',topic:'Java',q:'Which collection does not allow duplicate elements?',options:['ArrayList','LinkedList','HashSet','Vector'],a:2,e:'HashSet stores unique elements.'},
 {id:'q3',topic:'SQL',q:'Which SQL clause filters grouped records?',options:['WHERE','ORDER BY','HAVING','LIMIT'],a:2,e:'HAVING filters groups after GROUP BY.'},
 {id:'q4',topic:'JavaScript',q:'Which declaration is block-scoped?',options:['var','let','global','static'],a:1,e:'let and const are block-scoped.'},
 {id:'q5',topic:'HTML',q:'Which element is used for the largest heading?',options:['<h6>','<head>','<h1>','<header>'],a:2,e:'h1 represents the highest-level heading.'},
 {id:'q6',topic:'CSS',q:'Which property controls space inside an element border?',options:['margin','padding','gap','outline'],a:1,e:'Padding is the inner spacing between content and border.'},
 {id:'q7',topic:'DSA',q:'What is the average time complexity of binary search?',options:['O(n)','O(log n)','O(n log n)','O(1)'],a:1,e:'Binary search halves the search interval each step.'},
 {id:'q8',topic:'Python',q:'Which Python type is immutable?',options:['list','dict','set','tuple'],a:3,e:'A tuple cannot be changed after creation.'},
 {id:'q9',topic:'Java',q:'Which method is the entry point of a standard Java application?',options:['start()','run()','main()','init()'],a:2,e:'The JVM starts execution at public static void main(String[] args).'},
 {id:'q10',topic:'SQL',q:'Which command retrieves rows from a table?',options:['GET','SELECT','FETCH TABLE','OPEN'],a:1,e:'SELECT retrieves data from one or more tables.'}
];
router.get('/questions', protect, (_req,res) => res.json({ durationSeconds:300, questions: questions.map(({a,e,...q})=>q) }));
router.post('/submit', protect, async (req,res,next) => {
 try {
  if (!Array.isArray(req.body.answers)) return res.status(400).json({message:'Answers must be an array.'});
  const answers = questions.map(q => { const item=req.body.answers.find(x=>x.questionId===q.id); return {questionId:q.id, selected:Number.isInteger(item?.selected)?item.selected:-1, correct:q.a, explanation:q.e}; });
  const score=answers.filter(x=>x.selected===x.correct).length;
  const result=await AssessmentResult.create({user:req.user._id,topic:'Mixed Skills',score,total:questions.length,answers});
  res.json({result:{id:result._id,score,total:questions.length,answers:answers.map(a=>({...a,question:questions.find(q=>q.id===a.questionId).q,options:questions.find(q=>q.id===a.questionId).options}))}});
 } catch(e){next(e);}
});
router.get('/history', protect, async(req,res,next)=>{try{const results=await AssessmentResult.find({user:req.user._id}).sort({createdAt:-1}).limit(20);res.json({results});}catch(e){next(e);}});
export default router;
