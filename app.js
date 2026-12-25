let l=0,f=0,data=[]
const pick=s=>s.split('|')[l]||s.split('|')[0]
function build(){
data=[]
function add(group,name,impl,space,ops,note){
for(let op of ops.split(';')){
let [action,t,w=t.replace('*','')]=op.split(':')
data.push({group,name,impl:pick(impl),space,action:pick(action),t,w,note:pick(note),type:['Sorting','Searching','Graph algorithms','Dynamic programming','Strings'].includes(group)?2:1})
}}
let a='Sequences',h='Hash tables',r='Trees & heaps',g='Graphs',s='Sorting',b='Searching',d='Graph algorithms'
add(a,'Dynamic array','list|Array|ArrayList','n','Index:1;Append:1*:n;Prepend:n;Remove last:1*:n;Find value:n;Insert middle:n;Remove middle:n','A contiguous array gives direct indexing. Middle edits shift the suffix. Growth occasionally copies the backing store. '+pick('Use xs.append(x) and xs.pop(). CPython can shrink on pop.|Use push and pop. Dense V8 arrays can trim storage. Sparse arrays and proxies differ.|Use add(x) and get(i). Removing the last element clears its slot without shrinking capacity.'))
if(l===2)data.find(x=>x.action==='Remove last').t=data.at(3).w='1'
add(h,'Hash map','dict|Map|HashMap','n','Key lookup:1:n;Insert:1*:n;Delete:1:n;Find value:n','Expected costs assume well-distributed hashes. '+pick('Open addressing probes slots until a key matches or an empty slot ends the search.|V8 uses an ordered hash table. Deleted entries can trigger compaction. ECMAScript does not guarantee constant lookup.|Buckets may become red-black trees. Comparable colliding keys can benefit from logarithmic search, but arbitrary equal-hash keys may require a scan.'))
add(h,'Hash set','set|Set|HashSet','n','Membership:1:n;Add:1*:n;Remove:1:n','Unique keys are hashed. Collisions can force a linear search. '+pick('Use x in seen.|Use seen.has(x).|HashSet stores keys in a HashMap.'))
add(a,'Stack','list|Array|ArrayDeque','n','Push:1*:n;Peek:1;Pop:'+(l===2?'1':'1*:n'),'Use one end only. '+pick('append and pop can resize the list.|push and pop operate on the tail of a dense array.|push and pop use the head of a circular array.'))
add(a,'Queue / deque','collections.deque|Custom ring buffer|ArrayDeque','n',l===0?'Enqueue:1;Dequeue:1;Peek:1;Middle index:n':'Enqueue:1*:n;Dequeue:1;Peek:1', 'Both ends are accessible directly. '+pick('Linked blocks avoid moving other items. Use append and popleft.|Advance a head index modulo capacity. Double on growth and clear removed slots. Array.shift has no constant-time guarantee.|A circular array supports offerLast and pollFirst. Growth copies the array.'))
add(a,'Linked list','Custom nodes|Custom nodes|LinkedList','n','Index:n;Find:n;Add first:1;Remove first:1','Doubly linked nodes with head and tail pointers. Finding a position requires traversal. Reconnecting known neighbors takes constant work.')
add(a,l?'Fixed array':'Tuple','tuple|Int32Array|int[]','n','Index:1;Search:n;Copy:n','Fixed-length contiguous storage. '+pick('Tuples hold immutable sequences of references. Copy means materializing a new sequence.|Each entry is a signed 32-bit integer.|Primitive integers are stored directly.'))
add(r,'Binary heap','heapq|Custom array heap|PriorityQueue','n','Peek min:1;Insert:log n*:n;Extract min:'+(l?'log n':'log n*:n')+';Heapify:n;Find arbitrary:n','Parent and child positions follow index arithmetic. Sifting crosses at most logarithmic height. Resizing can copy all entries. Bottom-up construction from an unsorted array is linear.')
for(let name of ['Ordered map','Ordered set'])add(r,name,l===2?(name.endsWith('map')?'TreeMap':'TreeSet'):'Custom red-black tree','n','Search:log n;Insert:log n;Delete:log n','Rotations and recoloring keep height logarithmic. '+pick('dict preserves insertion order rather than sorted order.|Map and Set iterate in insertion order.|TreeSet uses TreeMap internally.'))
add(r,'Binary search tree','Custom nodes','n','Lookup:log n:n;Insert:log n:n;Delete:log n:n;Traversal:n','Random insertion order gives expected logarithmic depth. Sorted inserts can form a chain without balancing.')
add(r,'Trie','Custom child arrays','n','Exact lookup:k;Insert:k;Prefix test:k','Follow one edge per character. k counts characters and n counts allocated nodes. Assume a fixed alphabet.')
add(r,'Union-find','Custom parent array','n','Find:α(n)*:log n;Union:α(n)*:log n','Union by rank limits depth. Path compression shortens future searches.')
add(r,'Segment tree','Custom array tree','n','Build:n;Range sum:log n;Point update:log n','Store sums for nested intervals. Each level contributes at most two boundary fragments.')
add(g,'Adjacency list','list of lists|Array of arrays|ArrayList lists','V + E','Neighbors:degree;Edge test:degree:V','Scan the outgoing list. Degree counts neighbors of the selected vertex in a simple graph.')
add(g,'Adjacency matrix','Nested lists|Uint8Array rows|boolean[][]','V²','Edge test:1;Set edge:1;Neighbors:V','Each vertex pair has a slot. Enumerating neighbors scans a whole row.')
add(b,'Linear search','list.index|indexOf|ArrayList.indexOf','1','Find:n','Compare entries until a match. The first element can match in constant time.')
add(b,'Binary search','bisect_left|Custom index loop|Arrays.binarySearch','1','Sorted lookup:log n','Halve a sorted random-access range at each step. '+pick('bisect_left returns an insertion index. Check equality before declaring a match.|Use a numeric comparator and integer midpoint.|This bound assumes a sorted primitive array.'))
add(s,'Library sort','list.sort()|Array.sort(compareFn)|Arrays.sort(Object[])','n','Sort:n log n', 'Stable adaptive merge sorting can exploit ordered runs for linear best time. '+pick('CPython uses Timsort with a Powersort merge policy.|V8 main uses PowerSort. Pass (a,b) => a-b for numbers. Other engines can differ.|OpenJDK uses TimSort for object arrays. Primitive arrays follow a separate path.'))
for(let [name,t,w,space,note] of [
['Merge sort','n log n','n log n','n','Merge sorted halves using a shared buffer. Stable when ties favor the left half.'],
['Quicksort','n log n','n²','n','Random pivots give expected balanced partitions for distinct keys. Naive two-sided recursion can use linear stack depth.'],
['Heapsort','n log n','n log n','1','Build a max heap in place and iteratively sift after each extraction.'],
['Insertion sort','n²','n²','1','Shift larger items right. Already sorted input takes linear time.'],
['Selection sort','n²','n²','1','Scan the remaining suffix for its minimum on every pass.'],
['Bubble sort','n²','n²','1','Swap adjacent inversions. Stop after a pass with no swaps for linear best time.'],
['Counting sort','n + k','n + k','n + k','Count integer keys across a range of size k and scatter into a temporary buffer.']])add(s,name,'Custom · '+pick('list|Array|int[]'),space,'Sort:'+t+':'+w,note)
for(let [name,impl,space,op,note] of [
['Breadth-first search','deque|Ring buffer|ArrayDeque','V','Traverse:V + E','Mark on enqueue. A FIFO queue visits vertices by distance in unweighted graphs.'],
['Depth-first search','list stack|Array stack|ArrayDeque','V','Traverse:V + E','Mark on push to keep one stack entry per vertex.'],
['Topological sort','deque|Ring buffer|ArrayDeque','V','Order DAG:V + E','Kahn’s algorithm queues vertices with zero remaining incoming edges.'],
['Dijkstra','heapq|Custom heap|PriorityQueue','V + E','Shortest paths:(V + E) log V','Use nonnegative weights and lazy duplicate heap entries. Skip stale distances. Assumes a simple graph.'],
['Bellman–Ford','Edge list','V','Shortest paths:V·E + V','Relax every edge for V−1 passes and check for reachable negative cycles.'],
['Kruskal','Sort + union-find','V + E','Spanning forest:V + E log E','Sort edges by weight, then join separate components. Includes sort workspace.'],
['Prim','heapq|Custom heap|PriorityQueue','V + E','Spanning tree:(V + E) log V','Queue crossing edges of a connected simple undirected graph and discard stale edges.'],
['Floyd–Warshall','Working matrix','V²','All pairs:V³','Use a separate distance matrix and try every intermediate vertex for every pair.']])add(d,name,impl,space,op,note+' '+(impl.includes('heap')||impl.includes('deque')||name.startsWith('Depth')?'Uses adjacency lists.':''))
add('Strings','KMP','Custom prefix table','m','Substring:n + m','Precompute fallback lengths for a pattern of length m, then scan n text units without backtracking. Assumes indexed characters.')
add('Dynamic programming','Edit distance','Custom rolling rows','m','Distance:n·m','For strings of positive lengths n and m, retain only two rows of the Levenshtein table.')
add('Dynamic programming','Longest increasing subsequence','Custom tails array','n','Length:n log n','Binary search the smallest possible tail for each subsequence length.')
}
function cost(x){
let y=x.replace('*','')
return '<b class="c '+(y==='1'?'a':y==='log n'?'b':y.includes('²')||y.includes('³')?'d':y==='n log n'?'e':y==='n'?'':'other')+'">O('+y+')'+(x.endsWith('*')?'*':'')+'</b>'
}
function render(){
 const query=q.value.trim().toLowerCase()
 const groups=new Map()
 const aliases={'Breadth-first search':'bfs','Depth-first search':'dfs','Binary search tree':'bst','Binary heap':'priority queue','Hash map':'dictionary hashmap','Dynamic array':'lists arrays','Union-find':'disjoint set'}
 let count=0,topics=0
 for(const x of data){
  if((f&&x.type!==f)||(cat.value&&cat.value!==x.group))continue
  const search=[x.name,x.impl,x.action,x.group,x.note,aliases[x.name],...[x.t,x.w,x.space].map(v=>'O('+v.replace('*','')+')')].join(' ').toLowerCase()
  if(!search.includes(query))continue
  if(!groups.has(x.group))groups.set(x.group,new Map())
  let group=groups.get(x.group)
  if(!group.has(x.name)){group.set(x.name,{...x,lines:new Map()});topics++}
  let lines=group.get(x.name).lines,key=x.t+'|'+x.w
  if(!lines.has(key))lines.set(key,{...x,actions:[]})
  lines.get(key).actions.push(x.action)
  count++
 }
 document.getElementById('status').textContent=pick('CPython 3.13|V8 main · dense arrays|OpenJDK 21')+' · '+topics+' topic'+(topics===1?'':'s')+' · '+count+' operation'+(count===1?'':'s')
 let out='<div class="heading"><span>Name & implementation</span><div class="line"><span>Operation</span><span>Typical time</span><span>Worst time</span></div><span>Space</span></div>'
 for(const [title,group] of groups){
  const storage=group.values().next().value.type===1
  out+='<div class="category">'+title+'<span>'+(storage?'Space = total storage':'Space = extra memory')+'</span></div>'
  for(const x of group.values()){
   let lines=[...x.lines.values()].map(y=>'<div class="line"><span>'+y.actions.join(', ')+'</span><span>'+cost(y.t)+'</span><span>'+cost(y.w)+'</span></div>').join('')
   out+='<button class="topic" aria-expanded="false"><div><strong>'+x.name+'</strong><code>'+x.impl+'</code></div><div>'+lines+'</div><div data-label="'+(storage?'Storage':'Extra space')+'">'+cost(x.space)+'</div></button><div hidden class="detail">'+x.note+'</div>'
  }
 }
 rows.innerHTML=count?out:'<p>No matches. <button id="reset">Clear filters</button></p>'
}
rows.onclick=e=>{
 if(e.target.id==='reset'){f=0;q.value=cat.value='';update();return}
 let topic=e.target.closest('.topic')
 if(topic){let detail=topic.nextElementSibling;detail.hidden=!detail.hidden;topic.setAttribute('aria-expanded',!detail.hidden)}
}
function update(){
build()
for(let [parent,v] of [[langs,l],[filters,f]])parent.querySelectorAll('button').forEach((el,i)=>{el.classList.toggle('on',v===i);el.setAttribute('aria-pressed',i===v)})
let prev=cat.value
cat.innerHTML='<option value="">All categories</option>'+[...new Set(data.filter(x=>!f||f===x.type).map(x=>x.group))].map(x=>'<option>'+x+'</option>').join('')
cat.value=prev
if(cat.selectedIndex<0)cat.selectedIndex=0
render()
}
langs.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{l=i;update()})
filters.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{f=i;cat.value='';update()})
q.oninput=cat.onchange=render
update()
