export const covers = [
  { id:'rose', name:'Rose', title:'A little surprise', caption:'I made this just for you.', bg:'#50162e', ink:'#ffbdcc' },
  { id:'night', name:'Midnight', title:'Under the stars', caption:'A memory worth keeping.', bg:'#171942', ink:'#dad1ff' },
  { id:'gold', name:'Honey', title:'Make a wish', caption:'Today is all yours.', bg:'#54321e', ink:'#ffdb96' }
];
export const getCover=(id:string)=>covers.find(c=>c.id===id)??covers[0];
export const giftPath=(slug:string,id:string)=>'/birthday/'+encodeURIComponent(slug)+'/'+getCover(id).id;
