import {describe,expect,it} from 'vitest';
import {normalizePayload} from './services/api.js';
import {daily,taskStats} from './utils.js';

describe('StudyOS stats',()=>{
  it('calculates productivity excluding archived tasks from total',()=>{
    expect(taskStats([{status:'completed'},{status:'todo'},{status:'archived'}]).productivity).toBe(50);
  });

  it('counts overdue active tasks',()=>{
    const yesterday=new Date(Date.now()-86400000).toISOString();
    expect(taskStats([{status:'todo',deadline:yesterday},{status:'completed',deadline:yesterday}]).overdue).toBe(1);
  });
});

describe('StudyOS payload helpers',()=>{
  it('normalizes labels and milestones text',()=>{
    expect(normalizePayload({title:'  Task  ',empty:'',labels_text:'a, b',milestones_text:'one, two'})).toMatchObject({title:'Task',labels:['a','b'],milestones:[{title:'one',completed:false},{title:'two',completed:false}]});
  });
});

describe('StudyOS date helpers',()=>{
  it('groups daily rows',()=>{
    const now=new Date().toISOString();
    const rows=daily([{created_at:now,value:2}], 'created_at', x=>x.value, 1);
    expect(rows).toHaveLength(1);
    expect(rows[0].value).toBe(2);
  });
});
