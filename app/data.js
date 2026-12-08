export const CH=[
{id:"poe",theme:"poe",ico:"👁️",title:"The Beating Heart",by:"Edgar Allan Poe · “The Tell-Tale Heart” · 1843",
role:"You are a nervous young man who shares a house with a kind old man. You insist you are perfectly sane.",
q:"True!—nervous—very, very dreadfully nervous I had been, and am; but why will you say that I am mad?",
sc:[
{h:"The Eye",t:"The old man has never wronged you. Yet one thing about him, his eye, disturbs you more each day, and the thought of being rid of it will not leave you alone.",o:[
["Move out and be rid of it",{c:1,p:1}],
["Confide in someone you trust",{p:1,f:1}],
["Let the idea grow in secret",{b:1,c:-2}]]},
{h:"The Eighth Night",mood:"dark",t:"Midnight. You stand at his bedroom door, lantern in hand, and hear only the old man breathing in the dark.",o:[
["Open the door slowly and watch him sleep",{b:1,c:-2,f:-1}],
["Turn back to your own bed",{c:2,p:1}],
["Wake him and speak honestly",{p:2,b:1}]]},
{h:"The Heartbeat",t:"The police sit in the room, polite and unsuspecting. But you hear a low, quick sound, like a watch wrapped in cotton, growing louder.",o:[
["Keep smiling and talk louder",{f:2,c:-1}],
["Confess at once",{c:2,b:1}],
["Blame the noise on the wind",{f:1,c:-1}]]}]},
{id:"wall",theme:"wall",ico:"🌀",title:"The Yellow Room",by:"Charlotte Perkins Gilman · “The Yellow Wall-Paper” · 1892",
role:"You are a woman on a “rest cure” in an upstairs room. Your husband is also your doctor.",
q:"There are things in that paper that nobody knows but me, or ever will.",
sc:[
{h:"The Prescription",t:"Your husband, John, orders total rest: no writing, no visitors, no hard thinking. He insists it is for your own good.",o:[
["Obey and rest",{f:2,c:-1}],
["Write in secret",{b:1,c:1,f:-1}],
["Confront John openly",{b:2,f:-1}]]},
{h:"The Pattern",t:"The wallpaper is a sickly, chaotic yellow. Lately you think you see a shape behind it: a woman, stooping and creeping.",o:[
["Dismiss it as nerves",{f:1}],
["Study it every day",{c:1,b:1}],
["Tell John what you see",{f:1,p:1}]]},
{h:"The Last Night",mood:"dark",t:"The door is unlocked. The paper hangs in strips. You can free the woman behind the pattern, leave the room, or return to bed.",o:[
["Tear down the paper",{b:2,f:-2}],
["Walk out and refuse more “treatment”",{c:2,b:1}],
["Return to bed and stay quiet",{f:2,c:-1}]]}]},
{id:"killers",theme:"killers",ico:"🍽️",title:"The Diner",by:"Ernest Hemingway · “The Killers” · 1927",
role:"You are Nick Adams, a young man sitting in Henry’s lunch-room when two strangers walk in.",
q:"There isn’t anything I can do about it.",
sc:[
{h:"Two Strangers",t:"Two men in tight coats sit at the counter. Their jokes have an edge. One of them looks at you and asks, “You’re a pretty bright boy, aren’t you?”",o:[
["Answer calmly and play along",{f:2}],
["Stare them down",{b:2,f:-1}],
["Look for a way to slip out",{c:1,b:-1}]]},
{h:"The Warning",mood:"dark",t:"The men leave. You learn they came to kill Ole Andreson, a former boxer who eats here. The cook mutters that you should stay out of it.",o:[
["Stay out of it, as the cook advises",{f:2,c:-1}],
["Go and warn Ole Andreson",{b:1,c:2,p:1}],
["Look for someone with authority",{c:1,f:1}]]},
{h:"The Wall",t:"You find Ole in his rooming-house bed, fully dressed, staring at the wall. You tell him everything.",o:[
["Urge him to run",{p:2,b:1}],
["Accept his silence and leave",{f:1,p:-1}],
["Promise to find help for him",{c:1,b:1,p:1}]]}]}];
export const TR={c:["Conscience","⚖️"],b:["Courage","🔥"],f:["Conformity","🎭"],p:["Compassion","💗"]};
export const AR={
c:["The Truth-Teller","🕯️","You follow your conscience even when it is uncomfortable. Poe’s narrator could not live long with his secret; you would listen to that inner voice far sooner."],
b:["The Rebel","🔥","You act while others only murmur. Like Gilman’s narrator at her wildest moment, you are ready to tear down whatever confines you, whatever the cost."],
f:["The Bystander","🎭","You keep the peace and avoid trouble. The cook in “The Killers” says, “You stay out of it.” Safety is tempting, but ask who pays for your silence."],
p:["The Gentle Witness","💗","Your first instinct is to see the person in danger and go to them. Nick walks through the night to warn a stranger, even though it will not change the outcome."]};
export const SYM={intro:["✦","✧","📖"],poe:["👁","🕯️","✦"],wall:["〰","🌼","✦"],killers:["☕","🍳","✦"],dark:["·","✦"]};
