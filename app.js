
const units=[
{id:1,name:"Thinking Geographically",weight:"8–10%",color:"#0f766e",
 vocab:["Scale","Site","Situation","Formal region","Functional region","Perceptual region","GIS","Remote sensing"],
 danger:"Students mix up site and situation.",
 save:"Site = the physical place itself. Situation = where it is in relation to other places.",
 plain:"This unit is about HOW geographers think — maps, regions, and why location matters."},
{id:2,name:"Population & Migration",weight:"12–17%",color:"#b45309",
 vocab:["DTM","Population pyramid","Dependency ratio","CBR","CDR","Push factor","Pull factor","Refugee","Intervening obstacle"],
 danger:"Students list rates but forget to explain consequences.",
 save:"Always connect demographic patterns to real effects: jobs, services, migration, health care.",
 plain:"This unit is about WHERE people live, why populations grow or shrink, and why people move."},
{id:3,name:"Cultural Patterns",weight:"12–17%",color:"#7c3aed",
 vocab:["Hearth","Relocation diffusion","Contagious diffusion","Hierarchical diffusion","Stimulus diffusion","Lingua franca","Universalizing religion","Ethnic religion"],
 danger:"Students confuse relocation and expansion diffusion.",
 save:"Relocation = people move and bring culture with them. Expansion = the idea spreads outward from the source.",
 plain:"This unit is about how culture (language, religion, food, customs) spreads from place to place."},
{id:4,name:"Political Patterns",weight:"12–17%",color:"#dc2626",
 vocab:["State","Nation","Nation-state","Sovereignty","Federal state","Unitary state","Gerrymandering","Devolution","Centripetal force","Centrifugal force","Supranationalism"],
 danger:"Students think devolution only means a country breaks apart.",
 save:"Devolution = power shifts FROM central government TO regions. A country can still exist.",
 plain:"This unit is about countries, borders, power, and what holds countries together or pulls them apart."},
{id:5,name:"Agriculture & Rural Land Use",weight:"12–17%",color:"#16a34a",
 vocab:["Subsistence agriculture","Commercial agriculture","Von Thünen model","Green Revolution","Food desert","Monoculture","Agribusiness"],
 danger:"Students memorize Von Thünen rings but forget WHY.",
 save:"The reason: perishable or heavy goods cost more to ship, so they go closer to the market.",
 plain:"This unit is about how farming works, where different crops grow, and how food gets to you."},
{id:6,name:"Cities & Urban Land Use",weight:"12–17%",color:"#0369a1",
 vocab:["Urbanization","Suburbanization","Gentrification","CBD","Edge city","Urban sprawl","Smart growth","Primate city","Rank-size rule"],
 danger:"Students describe gentrification as only good or only bad.",
 save:"Gentrification = investment arrives, rents rise, longtime residents may be displaced.",
 plain:"This unit is about how cities grow, change, and are organized — and who benefits or gets left out."},
{id:7,name:"Industrial Development",weight:"12–17%",color:"#9d174d",
 vocab:["GDP","GNI","HDI","Rostow","Wallerstein","Core","Periphery","Semi-periphery","Outsourcing","Deindustrialization"],
 danger:"Students mix up Rostow and Wallerstein.",
 save:"Rostow = countries grow through stages (hopeful). Wallerstein = unequal global structures can keep peripheral economies dependent (critical).",
 plain:"This unit is about why some countries are rich and others are poor, and how factories and trade shape that."}
];

const unitReviews={
1:{big:"Geography studies WHERE things are, WHY they are there, and HOW places connect to each other.",
   know:["Site (physical features) vs. situation (relative location/connections)","Types of regions: formal, functional, perceptual","Scale of analysis changes patterns","GIS stores and maps geographic data","Map projections distort shapes, size, or distance"],
   models:["Formal, functional, and perceptual regions","Scale of analysis","GIS and remote sensing"],
   mistakes:["Calling 'situation' the physical features (that's site)","Forgetting that scale changes what pattern you see","Giving vague map evidence like 'the map shows...'"],
   frq:["Use site AND situation together in the same answer","Describe a spatial pattern first, then explain it","Reference specific evidence from the map or scenario"],
   practice:"Explain how a city's situation could help it grow economically."},
2:{big:"Population patterns are explained by birth rates, death rates, age structure, migration, and government policy.",
   know:["DTM stages 1–4 (and sometimes 5)","Population pyramids — what shape means what","Push and pull factors for migration","Dependency ratio: dependents vs. workers","Effects of aging populations vs. youth bulges"],
   models:["Demographic Transition Model","Epidemiological Transition Model","Ravenstein's Laws of Migration"],
   mistakes:["Saying Stage 2 has LOW birth rates (it has HIGH birth rates, falling death rates)","Forgetting migration is separate from natural increase","Describing a pyramid shape without explaining what it MEANS"],
   frq:["Connect demographic data to real economic or social effects","Use 'because' when explaining migration causes","Explain the CONSEQUENCES of aging or youth bulges"],
   practice:"Explain one economic challenge caused by an aging population."},
3:{big:"Culture spreads through diffusion and shows up on the landscape through language, religion, food, and customs.",
   know:["Relocation diffusion (people move, carry culture)","Contagious diffusion (spreads like a disease)","Hierarchical diffusion (spreads through levels: big city → small city)","Stimulus diffusion (idea adapts as it spreads)","Universalizing vs. ethnic religions"],
   models:["Types of diffusion","Cultural hearths","Cultural landscapes"],
   mistakes:["Mixing up relocation diffusion and expansion diffusion","Just naming a religion without explaining HOW it spread","Forgetting culture often CHANGES as it diffuses"],
   frq:["Identify the TYPE of diffusion","Describe the cultural trait","Explain how globalization speeds up or changes diffusion"],
   practice:"Explain how stimulus diffusion can change a cultural trait as it spreads."},
4:{big:"Political geography studies states, boundaries, power, identity, and the forces that keep countries together or pull them apart.",
   know:["State vs. nation (they are NOT the same)","Sovereignty = supreme authority over territory","Gerrymandering manipulates voting district lines","Devolution shifts power to regions","Centripetal forces unify; centrifugal forces divide"],
   models:["Federal vs. unitary states","Supranationalism (like the EU)","Types of political boundaries"],
   mistakes:["Saying 'nation' and 'state' are the same thing","Confusing centripetal (unifying) and centrifugal (dividing)","Thinking devolution always means the country breaks apart"],
   frq:["Name the political process","Explain cultural or economic causes","Connect boundaries to representation or conflict"],
   practice:"Explain one centrifugal force that could lead to devolution."},
5:{big:"Agriculture is shaped by climate, land cost, distance to market, technology, and food systems.",
   know:["Von Thünen model (perishable/heavy goods → near market)","Subsistence vs. commercial agriculture","Green Revolution: high-yield crops + tech → more food","Food deserts: low access to affordable healthy food","Agribusiness: large-scale industrial farming"],
   models:["Von Thünen agricultural land-use model","Bid-rent theory","Commodity chains"],
   mistakes:["Memorizing the rings without explaining transport cost","Ignoring negative effects of the Green Revolution","Confusing subsistence and commercial farming"],
   frq:["Connect distance to market with land-use decisions","Explain BOTH benefits and costs of Green Revolution","Use specific examples of food access issues"],
   practice:"Explain why dairy farming is close to the market in Von Thünen's model."},
6:{big:"Urban geography studies city growth, land use patterns, inequality, infrastructure, and sustainability.",
   know:["Gentrification: investment + displacement","CBD = commercial core, high land values","Edge cities: suburban job/retail centers","Urban sprawl: low-density outward expansion","Smart growth: planned, sustainable development"],
   models:["Concentric zone model","Sector model","Multiple nuclei model","Latin American city model"],
   mistakes:["Treating gentrification as ONLY good or ONLY bad","Forgetting policies that can reduce displacement","Confusing edge city with CBD"],
   frq:["Identify the urban process","Describe benefits AND costs","Explain a policy solution"],
   practice:"Explain one policy that could reduce displacement from gentrification."},
7:{big:"Development and industry are shaped by globalization, trade, labor, technology, and unequal power between countries.",
   know:["HDI = income + education + life expectancy (better than GDP alone)","Rostow = stage-based development","World-systems theory = unequal core–periphery relationships","Outsourcing = contracting with another company; offshoring = moving work to another country","Deindustrialization: manufacturing jobs lost in wealthy countries"],
   models:["Rostow's stages of growth","Wallerstein world-systems theory","Weber industrial location theory"],
   mistakes:["Mixing up Rostow (hopeful, stages) and Wallerstein (critical, unequal)","Using GDP alone as your only development measure","Forgetting BOTH winners and losers from globalization"],
   frq:["Compare different development measures","Explain offshoring impacts on workers","Connect globalization to inequality"],
   practice:"Explain one negative impact of offshoring on manufacturing workers in a high-income country."}
};

const prompts=[
{unit:1,title:"Site, Situation, and Scale",scenario:"A city developed where two rivers meet. Later, it grew because a major interstate highway and rail line connected it to nearby markets. A regional map shows the city as a transportation hub, while a local map shows different neighborhoods with unequal access to services.",
 parts:[
 ["A","Identify","Identify the geographic concept that describes the physical characteristics of the city's location.","Site."],
 ["B","Define","Define situation.","Situation is the location of a place relative to other places and connections, such as trade routes, highways, rivers, or nearby markets."],
 ["C","Describe","Describe one way the city's site may have supported its early growth.","The rivers provided water access, fertile land, or transportation routes that helped people settle and trade there."],
 ["D","Explain","Explain how the city's situation helped it grow economically.","The interstate and rail connections helped the city grow because they improved transportation, trade, and access to markets, attracting businesses and workers."],
 ["E","Explain","Explain how changing the scale of analysis from regional to local could change what a geographer sees.","Changing from regional to local scale changes the interpretation because the regional map shows broad transportation connections, while the local map reveals neighborhood-level differences in services or access."],
 ["F","Apply","Apply GIS to this scenario by explaining one layer a geographer could add to study inequality in the city.","A geographer could add a transit, income, grocery-store, or school-access layer in GIS to compare which neighborhoods have fewer services."],
 ["G","Evaluate","Evaluate one planning decision that could improve access for residents in underserved neighborhoods.","Expanding bus routes or adding services in underserved neighborhoods could improve access because residents would have better connections to jobs, food, schools, or health care."]]},
{unit:2,title:"Population and Migration",scenario:"A country has a rising median age, low fertility, and a shrinking workforce. At the same time, some leaders support immigration to fill labor shortages, while others worry about pressure on housing and services.",
 parts:[
 ["A","Identify","Identify one demographic indicator that shows an aging population.","A high elderly dependency ratio, a top-heavy population pyramid, low fertility rate, or rising median age."],
 ["B","Define","Define dependency ratio.","Dependency ratio compares the number of dependents, such as children and elderly people, to the working-age population."],
 ["C","Describe","Describe one economic challenge caused by an aging population.","An aging population can increase pension costs, health-care spending, or labor shortages."],
 ["D","Explain","Explain how immigration could help address a shrinking workforce.","Immigration could help because working-age migrants fill labor shortages and contribute taxes, reducing pressure on the existing workforce."],
 ["E","Explain","Explain one possible social or political challenge connected to increased immigration.","Increased immigration may create political tension because some residents may worry about cultural change, competition for housing, or pressure on public services."],
 ["F","Apply","Apply the Demographic Transition Model by identifying the stage most likely associated with low birth rates and low death rates.","Stage 4, or sometimes Stage 5, is associated with low birth rates and low death rates."],
 ["G","Evaluate","Evaluate one policy a government could use to respond to an aging population.","A government could raise the retirement age to keep adults employed longer, slowing the decline in the workforce."]]},
{unit:3,title:"Cultural Diffusion",scenario:"A cultural trait begins in one hearth, spreads through migration, and is later adapted by businesses and communities in different countries. In some places, the trait changes to fit local languages, religions, or food preferences.",
 parts:[
 ["A","Identify","Identify the term for the place where a cultural trait begins.","A cultural hearth."],
 ["B","Define","Define relocation diffusion.","Relocation diffusion is the spread of a cultural trait when people move and bring that trait with them."],
 ["C","Describe","Describe one example of stimulus diffusion.","A global restaurant changing its menu to fit local religious or cultural food preferences is an example of stimulus diffusion."],
 ["D","Explain","Explain how migration can spread culture.","Migration spreads culture because migrants bring languages, religions, foods, and customs with them to new places."],
 ["E","Explain","Explain how globalization can speed up cultural diffusion.","Globalization speeds up diffusion because communication technology, trade, media, and travel allow cultural traits to spread faster across long distances."],
 ["F","Apply","Apply the concept of lingua franca to global cultural interaction.","A lingua franca, such as English in global business, helps different language groups communicate and exchange cultural or economic ideas."],
 ["G","Evaluate","Evaluate one effect of cultural diffusion on local cultures.","Cultural diffusion can increase diversity and access to new ideas, but it can also weaken local traditions because global cultural traits may replace or change local practices."]]},
{unit:4,title:"Devolution and Political Power",scenario:"A culturally distinct region within a country is demanding more autonomy from the central government. The region has its own language, a strong regional identity, and claims that national policies do not meet local needs.",
 parts:[
 ["A","Identify","Identify the political process described in the scenario.","Devolution."],
 ["B","Define","Define sovereignty.","Sovereignty is the authority of a state to govern itself and control its territory without outside interference."],
 ["C","Describe","Describe one cultural factor that could lead to devolution.","A distinct language, religion, ethnicity, or regional identity can lead to devolutionary pressure."],
 ["D","Explain","Explain how regional identity can create devolutionary pressure.","Regional identity can create devolutionary pressure because people may feel more loyal to their region than the central government and demand local control."],
 ["E","Explain","Explain how a federal system could reduce devolutionary pressure.","A federal system could reduce devolutionary pressure because it gives regions some political authority, allowing local needs to be addressed without full independence."],
 ["F","Apply","Apply the concept of centrifugal force to this scenario.","The distinct regional identity is a centrifugal force because it pulls people away from national unity and toward regional autonomy."],
 ["G","Evaluate","Evaluate one policy a central government could use to keep the state unified.","The government could grant regional autonomy, protect language rights, or share revenue because these policies address grievances while keeping the country together."]]},
{unit:5,title:"Agricultural Land Use",scenario:"Farmers in a region choose different types of agriculture based on their distance from a central market city. Perishable products are produced closer to the city, while less perishable crops are produced farther away.",
 parts:[
 ["A","Identify","Identify the agricultural land-use model described in the scenario.","The Von Thünen model."],
 ["B","Define","Define commercial agriculture.","Commercial agriculture is farming primarily for sale in markets rather than mainly for family consumption."],
 ["C","Describe","Describe the pattern of agricultural land use in the Von Thünen model.","Agricultural activities are arranged in rings around a central market, with perishable or expensive-to-transport goods closer to the market."],
 ["D","Explain","Explain why dairy or market gardening is located close to the market.","Dairy and market gardening are close to the market because these products spoil quickly and cost more to transport over long distances."],
 ["E","Explain","Explain one limitation of the Von Thünen model in the real world.","The model is limited because real landscapes include roads, rivers, mountains, government policies, refrigeration, and multiple markets that change land-use patterns."],
 ["F","Apply","Apply the Green Revolution to explain one change in agricultural production.","The Green Revolution increased production because high-yield seeds, fertilizers, irrigation, and machinery allowed farmers to grow more food."],
 ["G","Evaluate","Evaluate one negative consequence of modern commercial agriculture.","Modern commercial agriculture can harm the environment because monoculture, fertilizer use, and irrigation may cause soil depletion, water pollution, or water shortages."]]},
{unit:6,title:"Gentrification and Urban Change",scenario:"A low-income urban neighborhood receives new private investment, rising rents, renovated housing, and new businesses catering to wealthier residents. Some residents welcome improvements, while others fear displacement.",
 parts:[
 ["A","Identify","Identify the urban process described in the scenario.","Gentrification."],
 ["B","Define","Define gentrification.","Gentrification is a process in which investment and higher-income residents move into a lower-income neighborhood, raising property values and rents."],
 ["C","Describe","Describe one positive effect of gentrification.","Gentrification can bring new businesses, improved housing, increased tax revenue, or better infrastructure."],
 ["D","Explain","Explain one negative effect of gentrification on longtime residents.","Gentrification can displace longtime residents because rising rents and property taxes make the neighborhood unaffordable."],
 ["E","Explain","Explain how redlining or past housing discrimination can shape present-day urban inequality.","Redlining can shape present-day inequality because neighborhoods denied loans and investment often experienced lower property values, fewer services, and concentrated poverty over time."],
 ["F","Apply","Apply the concept of scale of analysis to this urban issue.","At the city scale, the neighborhood may look like an area of new investment, but at the local scale GIS data may reveal displacement, rent increases, or unequal access to services."],
 ["G","Evaluate","Evaluate one policy that could reduce displacement from gentrification.","Affordable housing requirements, rent stabilization, community land trusts, or tenant protections could reduce displacement because they help longtime residents remain in the neighborhood despite rising costs."]]},
{unit:7,title:"Globalization and Development",scenario:"A company closes a factory it owns in a high-income country and opens one it owns in a lower-income country. It keeps headquarters, research, and marketing in the high-income country.",
 parts:[
 ["A","Identify","Identify the economic process in which the company moves manufacturing operations to another country.","Offshoring."],
 ["B","Define","Define HDI.","HDI, or Human Development Index, measures development using income, education, and life expectancy."],
 ["C","Describe","Describe one benefit of the offshored manufacturing for the lower-income country.","Offshored manufacturing can bring jobs, foreign investment, industrial growth, or export income."],
 ["D","Explain","Explain one negative effect of offshoring on manufacturing workers in the high-income country.","Offshoring can reduce manufacturing employment in the high-income country when production is relocated abroad, contributing to job loss or deindustrialization."],
 ["E","Explain","Explain how Wallerstein's world-systems theory would interpret this relationship.","World-systems theory would interpret this relationship as unequal because core countries keep high-value activities while peripheral or semi-peripheral countries provide lower-wage labor."],
 ["F","Apply","Apply Rostow's model to explain how industrialization might affect a lower-income country.","Using Rostow's model, industrialization could help a country move toward takeoff because manufacturing investment increases production, jobs, and infrastructure."],
 ["G","Evaluate","Evaluate one strategy a lower-income country could use to increase development.","A country could invest in education, infrastructure, higher-value industries, or fair trade policies because these strategies reduce dependency and increase local economic benefits."]]}
];

const quiz=[["Unit 1","Which term refers to the physical characteristics of a place, like landforms or water access?",["Site","Situation","Scale","Region"],"Site","Site means the physical features of a location — landforms, climate, water access. Situation means where a place is RELATIVE to other places."],["Unit 1","A city sits at a major river crossing on an interstate highway. This is an example of its...",["Situation","Site","Formal region","Density"],"Situation","Situation = relative location and connections to other places (like highways and rivers that link it to other cities)."],["Unit 1","A region defined by a shared measurable characteristic (like a climate zone) is called a...",["Formal region","Functional region","Perceptual region","Vernacular region"],"Formal region","A formal region has a shared measurable characteristic. Example: the Sahara Desert or the Corn Belt."],["Unit 1","A pizza delivery zone centered on one restaurant is best described as a...",["Functional region","Formal region","Perceptual region","Cultural hearth"],"Functional region","A functional region is organized around a node and the flows connected to it. Here, the restaurant is the node and its delivery trips define the surrounding service area."],["Unit 1","GIS is mainly used to...",["Store, analyze, and map spatial data","Predict birth rates only","Measure HDI","Create new countries"],"Store, analyze, and map spatial data","GIS (Geographic Information Systems) helps geographers layer and analyze spatial information from multiple data sources."],["Unit 2","A country in Stage 2 of the DTM usually has...",["High birth rates and falling death rates","Low birth rates and low death rates","High death rates and low birth rates","Negative natural increase"],"High birth rates and falling death rates","Stage 2 has RAPID population growth — death rates fall (better medicine/food) but birth rates stay high."],["Unit 2","A population pyramid with a very wide base usually shows...",["High birth rates","An aging population","Low fertility","High elderly dependency"],"High birth rates","A wide base = many young children = high fertility and high birth rates."],["Unit 2","Which of these is a PUSH factor for migration?",["War or conflict","Higher wages","Better schools","Political freedom"],"War or conflict","Push factors PUSH people out of a place. Pull factors ATTRACT people to a new place."],["Unit 2","Which of these is a PULL factor?",["Drought","Conflict","Job opportunities","Religious persecution"],"Job opportunities","Job opportunities attract migrants. That makes it a pull factor."],["Unit 2","A high dependency ratio means...",["Many dependents compared to working-age people","Everyone is working age","Birth rates are zero","Migration has stopped"],"Many dependents compared to working-age people","Dependency ratio compares dependents (children + elderly) to working-age people. High = more economic pressure."],["Unit 3","A cultural hearth is...",["The place where a cultural trait originates","A boundary between countries","A type of suburb","A farming model"],"The place where a cultural trait originates","A hearth is the origin or birthplace of a cultural trait (language, religion, food, etc.)."],["Unit 3","Migrants bringing their home language to a new country is an example of...",["Relocation diffusion","Stimulus diffusion","Contagious diffusion","Hierarchical diffusion"],"Relocation diffusion","Relocation diffusion = the people MOVE and physically carry their culture with them."],["Unit 3","A fashion trend spreading from NYC and LA to smaller towns is an example of...",["Hierarchical diffusion","Relocation diffusion","Devolution","Stimulus diffusion"],"Hierarchical diffusion","Hierarchical diffusion spreads from large/important places to smaller ones — following a hierarchy."],["Unit 3","McDonald's adding a McSpicy Paneer burger in India to fit local tastes is an example of...",["Stimulus diffusion","Contagious diffusion","Relocation diffusion","Distance decay"],"Stimulus diffusion","Stimulus diffusion: the IDEA spreads, but it ADAPTS or changes in the new place. The brand spreads, but the menu item changes."],["Unit 3","A lingua franca is...",["A shared language used for communication between different groups","A local dialect only spoken in one region","A type of ethnic religion","A physical geographic boundary"],"A shared language used for communication between different groups","A lingua franca allows people who speak different native languages to communicate. Example: English is used as a lingua franca in global business."],["Unit 4","For a territory to be a STATE, it must have...",["Defined territory, population, government, and sovereignty","Only one language","No neighboring countries","Only one ethnic group"],"Defined territory, population, government, and sovereignty","A state (country) needs: territory with borders, a population, a government, and sovereignty (supreme authority)."],["Unit 4","A NATION is...",["A group of people with shared cultural identity","The same thing as a state","A central business district","A farming region"],"A group of people with shared cultural identity","Nation = people with shared culture, history, language, or identity. State = political unit. They are NOT the same."],["Unit 4","Devolution is best described as...",["Transfer of power from central to regional governments","Power moving only to global organizations","Drawing unfair voting districts","Ending all international trade"],"Transfer of power from central to regional governments","Devolution shifts power DOWNWARD from the central government to regional or local levels."],["Unit 4","Gerrymandering is used to influence...",["Political representation in elections","Agricultural output","Population growth","Cultural diffusion"],"Political representation in elections","Gerrymandering manipulates voting district boundaries to give one party an advantage."],["Unit 4","A centripetal force...",["Unifies and strengthens a state","Pulls a state apart","Always causes war","Reduces sovereignty"],"Unifies and strengthens a state","Centripetal = CENTER-seeking = brings people together. Centrifugal = pulls APART. Remember: CENTRIpetal = CENTER."],["Unit 5","Von Thünen's model explains...",["Agricultural land use patterns around a market","Political voting districts","Population aging","Religious diffusion"],"Agricultural land use patterns around a market","The model predicts WHAT gets farmed WHERE based on distance from the market and transportation costs."],["Unit 5","In Von Thünen's model, dairy is close to the market because...",["It is perishable and expensive to transport","It is always grown in deserts","It is not profitable","It only grows near cities"],"It is perishable and expensive to transport","Dairy spoils quickly AND is heavy. Both factors make transporting it far too costly, so farms locate near the market."],["Unit 5","Subsistence agriculture means...",["Growing food mainly for your own family or local use","Growing food only for global export","Factory-scale food production","Urban farming only"],"Growing food mainly for your own family or local use","Subsistence = survival farming. You grow what your family eats, not to sell on a large scale."],["Unit 5","The Green Revolution increased food production mainly through...",["High-yield seeds, fertilizers, irrigation, and technology","Reducing technology","Ending irrigation","Only traditional farming"],"High-yield seeds, fertilizers, irrigation, and technology","The Green Revolution (1960s–70s) used science and technology to dramatically increase crop yields in developing countries."],["Unit 5","A food desert is an area with...",["Limited access to affordable, healthy food","No political power","No highway access","No religious buildings"],"Limited access to affordable, healthy food","Food deserts exist in many low-income urban and rural areas where grocery stores are scarce."],["Unit 6","Gentrification usually involves...",["New investment, rising rents, and possible displacement of longtime residents","Only rural farming changes","Lower land values","Less business activity"],"New investment, rising rents, and possible displacement of longtime residents","Gentrification = private investment flows into a lower-income neighborhood → rents rise → longtime residents may be displaced."],["Unit 6","The CBD is...",["The central business district — the commercial core of a city","The countryside boundary district","A rural farming zone","A type of diffusion"],"The central business district — the commercial core of a city","The CBD has the highest land values, tallest buildings, and most business activity in a city."],["Unit 6","Urban sprawl is...",["Low-density expansion of a city outward into surrounding land","A decline in birth rates","A type of cultural diffusion","An agricultural practice"],"Low-density expansion of a city outward into surrounding land","Sprawl = the city spreads outward with low-density development (strip malls, subdivisions) that requires cars."],["Unit 6","Smart growth policies are designed to...",["Reduce sprawl and encourage sustainable, walkable development","Encourage unlimited outward expansion","Remove public transportation","End all zoning rules"],"Reduce sprawl and encourage sustainable, walkable development","Smart growth promotes compact, transit-friendly, environmentally sustainable urban development."],["Unit 6","An edge city is...",["A large suburban area with offices, retail, and entertainment","The original downtown area only","A small rural village","A refugee settlement"],"A large suburban area with offices, retail, and entertainment","Edge cities develop OUTSIDE the traditional CBD, usually near highway interchanges, with their own job centers."],["Unit 7","HDI measures development using...",["Income, education, and life expectancy","Only GDP","Only population density","Only urbanization rate"],"Income, education, and life expectancy","HDI is better than GDP alone because it captures three dimensions of human development, not just economic output."],["Unit 7","Rostow's model describes...",["Stages that all countries can move through to develop economically","Agricultural zones around a market","How religions spread","How voting districts are drawn"],"Stages that all countries can move through to develop economically","Rostow argued every country can develop by moving through five stages (like traditional society → mass consumption)."],["Unit 7","Wallerstein's world-systems theory argues...",["Core countries benefit from unequal economic relationships with peripheral countries","All countries develop through identical stages","Climate alone determines national wealth","Countries develop independently of global trade"],"Core countries benefit from unequal economic relationships with peripheral countries","World-systems theory emphasizes structural unequal exchange: core economies tend to control higher-value activities, while peripheral economies can remain dependent on lower-value production and exports."],["Unit 7","Core countries in Wallerstein's model are usually...",["Wealthy, industrialized, and in control of high-value production","Poor and agricultural","Isolated from world trade","Without manufacturing"],"Wealthy, industrialized, and in control of high-value production","Core countries (like the US, Germany, Japan) dominate high-value manufacturing, finance, and technology."],["Unit 7","Outsourcing means...",["Contracting work to an outside company, often to reduce costs","Moving company operations to another country","Ending all international trade","Replacing service jobs with primary-sector work"],"Contracting work to an outside company, often to reduce costs","Outsourcing means hiring an external company to perform work. Offshoring means moving work to another country; a company can outsource domestically or outsource work to a firm abroad."]];
const CORE_CED_TOPICS=[
  '1.4','1.4','1.7','1.7','1.2',
  '2.5','2.3','2.10','2.10','2.3',
  '3.3','3.4','3.4','3.4','3.7',
  '4.1','4.1','4.8','4.6','4.10',
  '5.8','5.8','5.6','5.5','5.11',
  '6.10','6.5','6.10','6.8','6.4',
  '7.3','7.5','7.5','7.5','7.6'
];
quiz.forEach((q,i)=>{if(CORE_CED_TOPICS[i])q.topic=CORE_CED_TOPICS[i];});

const verbs=[
["Identify","Name it. One word or phrase is enough. Don't over-explain.","Identify one push factor: War."],
["Define","Explain what the term means. Don't use the word to define itself.","Define devolution: Devolution is the transfer of power from a central government to regional governments."],
["Describe","Give a detail, characteristic, or example. Show what it looks like.","Describe one effect of gentrification: Rising rents may displace longtime residents."],
["Explain","Show a clear cause-and-effect connection. Words such as 'because,' 'therefore,' or 'this leads to' can help, but no exact connector is required.","Explain: Rising rents displace residents because housing becomes unaffordable for lower-income families."],
["Compare","State one similarity or one difference. Be specific.","Compare core and periphery: Both participate in the global economy, but core countries control high-value production while periphery countries export raw materials."]
];

const drills=[
["Identify","Unit 2","Identify one pull factor for migration.","Higher wages, job opportunities, family reunification, political safety, or access to education."],
["Describe","Unit 6","Describe one effect of gentrification on a neighborhood.","Rising rents, new businesses, improved infrastructure, or displacement of longtime lower-income residents."],
["Explain","Unit 4","Explain how devolution can weaken a state.","Devolution can weaken a state because regional groups may gain enough power to demand full independence, reducing national unity and central authority."],
["Explain","Unit 5","Explain why dairy farms are close to the market in Von Thünen's model.","Dairy farms are close to the market because dairy products are perishable and heavy, making them expensive to transport over long distances."],
["Identify","Unit 3","Identify one type of expansion diffusion.","Contagious, hierarchical, or stimulus diffusion."],
["Describe","Unit 7","Describe one characteristic of a core country in Wallerstein's model.","Core countries are wealthy, industrialized, and control high-value manufacturing, finance, and technology."],
["Explain","Unit 2","Explain one consequence of a high dependency ratio.","A high dependency ratio strains the economy because fewer working-age people must support more elderly and young dependents, increasing government spending on pensions and social services."],
["Explain","Unit 3","Explain how hierarchical diffusion works.","Hierarchical diffusion spreads from larger or more important places to smaller ones because trends and ideas often start in major cities before reaching smaller communities."]
];

const topTerms=[
["Gentrification","When money flows into a low-income neighborhood, raising rents and sometimes pushing out longtime residents.","A neighborhood that had cheap rent gets new coffee shops and condos. Longtime residents who can't afford the higher rents have to move."],
["DTM (Demographic Transition Model)","A model that shows how countries move from high birth/death rates to low birth/death rates as they develop.","Stage 2 countries (like parts of Sub-Saharan Africa) have falling death rates but still-high birth rates → population EXPLODES."],
["Population pyramid","A bar chart showing the age and sex structure of a population. Tells you if a country is young and growing, or old and shrinking.","A wide base = lots of young people = growing population. A narrow base = few children = shrinking population."],
["Diffusion","How cultural traits, ideas, diseases, or technologies spread from one place to another.","Relocation = people move and bring culture. Contagious = spreads from person to person. Hierarchical = big city to small city. Stimulus = idea adapts as it spreads."],
["Devolution","When a central government gives power to regional governments or groups — the country stays together but regions get more control.","Scotland having its own parliament within the UK is devolution. The UK still exists; Scotland just has more local power."],
["Von Thünen Model","A model explaining that farmers decide what to grow based on distance to the market — perishable/heavy stuff goes close, cheap/light stuff goes far.","Dairy (perishable, heavy) → near the market. Grain (cheap to ship) → farther away."],
["Wallerstein vs. Rostow","Rostow is stage-based: countries can develop by moving through stages. Wallerstein is structural: the world economy divides places into core, semi-periphery, and periphery, and unequal exchange can reproduce dependency.","Rostow would focus on Nigeria's path toward 'takeoff.' Wallerstein would focus on how exporting lower-value raw materials while importing higher-value manufactured goods can keep Nigeria in a dependent position."],
["HDI","Human Development Index — measures a country's development using income, education, AND life expectancy. Better than GDP alone.","A country might have high GDP (oil wealth) but low HDI if that money isn't improving education or health for ordinary people."],
["Centripetal vs. Centrifugal forces","Centripetal forces UNITE a country (shared language, strong economy, national pride). Centrifugal forces DIVIDE it (ethnic conflict, regional inequality).","A common national language is centripetal. A civil war over ethnic territory is centrifugal."],
["Gerrymandering","Drawing voting district lines to unfairly benefit one political party or group.","If you draw a district shaped like a snake just to lump all the opposition voters together, that's gerrymandering."],
["Push & Pull factors","Push = reasons to LEAVE a place. Pull = reasons to GO somewhere new.","War (push), famine (push). Job opportunities (pull), family members already there (pull)."],
["CBD (Central Business District)","The commercial core of a city. Tallest buildings, most expensive land, most businesses.","Times Square in New York, the Loop in Chicago. High land value because everyone wants to be there."],
["Outsourcing","Hiring an outside company to do work; that company may be domestic or foreign.","Offshoring means moving work abroad. Hiring a foreign firm is both outsourcing and offshoring."],
["Green Revolution","Starting in the 1960s, scientists developed high-yield crop varieties and used fertilizers and irrigation to dramatically increase food production.","India was facing famine in the 1960s. The Green Revolution helped it become food-sufficient — but also caused environmental problems from overuse of fertilizers."],
["Site vs. Situation","Site = the physical features OF the place (hills, rivers, climate). Situation = where the place IS relative to other places (connections, trade routes).","San Francisco's SITE: hilly peninsula, bay, fog. San Francisco's SITUATION: Pacific coast, near tech industry in Silicon Valley, major port connecting to Asia."]
];
const flashcards=[{"unit": 1, "term": "Scale", "def": "The level at which something is studied, such as local, regional, national, or global.", "ex": "A pattern may look different at the city scale than it does at the national scale."}, {"unit": 1, "term": "Site", "def": "The physical characteristics of a place itself, such as landforms, climate, water, or resources.", "ex": "Seattle's site includes Puget Sound, hills, and access to water."}, {"unit": 1, "term": "Situation", "def": "Where a place is located relative to other places and connections.", "ex": "A city near highways, ports, or trade routes has a strong situation."}, {"unit": 1, "term": "Formal Region", "def": "An area with a shared measurable trait.", "ex": "A state, climate zone, or wheat-growing region can be a formal region."}, {"unit": 1, "term": "Functional Region", "def": "An area organized around a central node or activity.", "ex": "A school district, bus route, or pizza delivery area is a functional region."}, {"unit": 1, "term": "Perceptual Region", "def": "A region based on people’s feelings, beliefs, or mental maps.", "ex": "The Pacific Northwest or “the South” can be perceptual regions."}, {"unit": 1, "term": "GIS", "def": "A computer system that stores, maps, and analyzes spatial data.", "ex": "A city might use GIS to map flood risk or school bus routes."}, {"unit": 1, "term": "Remote Sensing", "def": "Collecting information about Earth from satellites or aircraft.", "ex": "Satellite images can show deforestation, urban growth, or wildfire damage."}, {"unit": 2, "term": "Demographic Transition Model", "def": "A model showing how birth and death rates change as countries develop.", "ex": "Stage 2 has high birth rates and falling death rates, so population grows quickly."}, {"unit": 2, "term": "Population Pyramid", "def": "A graph showing a population’s age and sex structure.", "ex": "A wide base means many young people and usually high birth rates."}, {"unit": 2, "term": "Dependency Ratio", "def": "The number of dependents compared to working-age people.", "ex": "An aging country may have more retirees supported by fewer workers."}, {"unit": 2, "term": "CBR", "def": "Crude birth rate: the number of births per 1,000 people in a year.", "ex": "A high CBR often means a population is growing quickly."}, {"unit": 2, "term": "CDR", "def": "Crude death rate: the number of deaths per 1,000 people in a year.", "ex": "CDR often falls when health care, sanitation, and food supplies improve."}, {"unit": 2, "term": "Push Factor", "def": "A reason people leave a place.", "ex": "War, drought, persecution, or unemployment can push people away."}, {"unit": 2, "term": "Pull Factor", "def": "A reason people move to a place.", "ex": "Jobs, safety, family, or education can pull migrants in."}, {"unit": 2, "term": "Refugee", "def": "A person forced to leave their country because of danger or persecution.", "ex": "People fleeing war across an international border may become refugees."}, {"unit": 3, "term": "Cultural Hearth", "def": "The place where a cultural trait begins.", "ex": "A religion, language, or crop may spread outward from its hearth."}, {"unit": 3, "term": "Relocation Diffusion", "def": "Culture spreads because people move and bring it with them.", "ex": "Migrants bring their language, food, or religion to a new country."}, {"unit": 3, "term": "Contagious Diffusion", "def": "A trait spreads rapidly from person to person or place to place.", "ex": "A viral trend spreading through a school is contagious diffusion."}, {"unit": 3, "term": "Hierarchical Diffusion", "def": "A trait spreads from important people or places to smaller ones.", "ex": "A fashion trend spreads from New York and Los Angeles to smaller cities."}, {"unit": 3, "term": "Stimulus Diffusion", "def": "The main idea spreads, but it changes to fit local culture.", "ex": "A fast-food chain changes its menu for local religious or cultural preferences."}, {"unit": 3, "term": "Lingua Franca", "def": "A shared language used by people who have different native languages.", "ex": "English is often used as a lingua franca in global business."}, {"unit": 3, "term": "Universalizing Religion", "def": "A religion that seeks converts and spreads widely.", "ex": "Christianity, Islam, and Buddhism are universalizing religions."}, {"unit": 3, "term": "Ethnic Religion", "def": "A religion closely tied to one ethnic group or place.", "ex": "Hinduism is often used as an example of an ethnic religion."}, {"unit": 4, "term": "State", "def": "A political unit with territory, population, government, and sovereignty.", "ex": "France, Japan, and Mexico are states."}, {"unit": 4, "term": "Nation", "def": "A group of people with a shared cultural identity.", "ex": "The Kurds are often described as a nation without their own state."}, {"unit": 4, "term": "Nation-State", "def": "A state whose borders closely match one nation’s cultural identity.", "ex": "Japan is often used as a classic example of a nation-state."}, {"unit": 4, "term": "Sovereignty", "def": "A state’s authority to control its territory and make its own decisions.", "ex": "A sovereign state can create laws and conduct foreign policy."}, {"unit": 4, "term": "Federal State", "def": "Power is divided between national and regional governments.", "ex": "The United States has federalism, with power shared by national and state governments."}, {"unit": 4, "term": "Unitary State", "def": "Most power is held by the central government.", "ex": "A unitary state can still have local governments, but the center has more power."}, {"unit": 4, "term": "Gerrymandering", "def": "Drawing voting districts to unfairly benefit a party or group.", "ex": "A strangely shaped district may be drawn to pack or split voters."}, {"unit": 4, "term": "Devolution", "def": "Power shifts from a central government to regional governments or groups.", "ex": "A region may gain its own parliament or more local control."}, {"unit": 4, "term": "Centripetal Force", "def": "Something that unifies or strengthens a state.", "ex": "A shared language, national identity, or strong economy can be centripetal."}, {"unit": 4, "term": "Centrifugal Force", "def": "Something that divides or weakens a state.", "ex": "Ethnic conflict, regional inequality, or separatism can be centrifugal."}, {"unit": 5, "term": "Subsistence Agriculture", "def": "Farming mainly to feed the farmer’s family or local community.", "ex": "A family grows rice mostly for their own household."}, {"unit": 5, "term": "Commercial Agriculture", "def": "Farming mainly to sell crops or animals for profit.", "ex": "A large wheat farm selling grain to national markets is commercial agriculture."}, {"unit": 5, "term": "Von Thünen Model", "def": "A model explaining agricultural land use based on distance to market and transportation cost.", "ex": "Dairy is close to the market because it is perishable and costly to transport."}, {"unit": 5, "term": "Green Revolution", "def": "Use of high-yield seeds, fertilizers, irrigation, and technology to increase food production.", "ex": "The Green Revolution increased grain production in parts of Asia and Latin America."}, {"unit": 5, "term": "Food Desert", "def": "An area with limited access to affordable, healthy food.", "ex": "A neighborhood with no nearby grocery store may be a food desert."}, {"unit": 5, "term": "Monoculture", "def": "Growing one crop over a large area.", "ex": "A huge corn-only farm is an example of monoculture."}, {"unit": 5, "term": "Agribusiness", "def": "Large-scale commercial farming connected to food processing, distribution, and sales.", "ex": "A corporation controlling farms, processing plants, and distribution is agribusiness."}, {"unit": 6, "term": "Urbanization", "def": "The growth of cities and the percentage of people living in urban areas.", "ex": "People moving from farms to cities increases urbanization."}, {"unit": 6, "term": "Suburbanization", "def": "The growth of areas outside the central city.", "ex": "Families moving from the city to subdivisions outside town is suburbanization."}, {"unit": 6, "term": "Gentrification", "def": "New investment in a lower-income neighborhood that raises rents and can displace longtime residents.", "ex": "New apartments and coffee shops can make rent too expensive for longtime residents."}, {"unit": 6, "term": "CBD", "def": "Central Business District: the commercial core of a city.", "ex": "Downtown skyscrapers, offices, and stores are often in the CBD."}, {"unit": 6, "term": "Edge City", "def": "A suburban area with major jobs, shopping, and entertainment outside the CBD.", "ex": "An office park and mall near a highway interchange can form an edge city."}, {"unit": 6, "term": "Urban Sprawl", "def": "Low-density outward growth of cities into surrounding land.", "ex": "Car-dependent subdivisions spreading into farmland are urban sprawl."}, {"unit": 6, "term": "Smart Growth", "def": "Planning policies that reduce sprawl and encourage walkable, sustainable development.", "ex": "Mixed-use housing near transit is a smart-growth strategy."}, {"unit": 6, "term": "Primate City", "def": "A city that is much larger and more influential than the next largest city in the country.", "ex": "Paris is often used as an example of a primate city in France."}, {"unit": 6, "term": "Rank-Size Rule", "def": "A pattern where the nth largest city is about 1/n the size of the largest city.", "ex": "The second-largest city is about half the size of the largest city."}, {"unit": 7, "term": "GDP", "def": "The total value of goods and services produced in a country.", "ex": "GDP measures economic output but not quality of life."}, {"unit": 7, "term": "GNI", "def": "The income earned by a country’s people and businesses, including income from abroad.", "ex": "GNI can include money earned by citizens or companies outside the country."}, {"unit": 7, "term": "HDI", "def": "Human Development Index: measures development using income, education, and life expectancy.", "ex": "HDI is usually better than GDP alone for measuring quality of life."}, {"unit": 7, "term": "Rostow Model", "def": "A model arguing countries develop by moving through stages of economic growth.", "ex": "Rostow’s “takeoff” stage is when industrialization accelerates."}, {"unit": 7, "term": "Wallerstein World-Systems Theory", "def": "A theory arguing the world economy is unequal, with core countries benefiting from periphery countries.", "ex": "Core countries often control high-value industries while periphery countries export raw materials."}, {"unit": 7, "term": "Core", "def": "Wealthy, industrialized countries with high-value production and global power.", "ex": "Core countries often dominate finance, technology, and advanced manufacturing."}, {"unit": 7, "term": "Periphery", "def": "Poorer countries often dependent on raw materials or low-wage labor.", "ex": "Periphery countries may export minerals or crops and import expensive manufactured goods."}, {"unit": 7, "term": "Semi-Periphery", "def": "Countries with both core-like and periphery-like traits.", "ex": "A semi-periphery country may manufacture goods but still depend on core countries for advanced technology."}, {"unit": 7, "term": "Outsourcing", "def": "Contracting work to an outside company, often to reduce costs.", "ex": "A company hires an outside manufacturer to produce components; if that firm is abroad, the work is also offshored."}, {"unit": 7, "term": "Deindustrialization", "def": "The decline of manufacturing jobs in a region or country.", "ex": "Factory closures in the Rust Belt are examples of deindustrialization."}];

const extraFlashcards=[{"unit": 1, "term": "Absolute Location", "def": "The exact location of a place, usually using latitude and longitude.", "ex": "47.6062° N, 122.3321° W identifies Seattle's absolute location."}, {"unit": 1, "term": "Relative Location", "def": "Where a place is located in relation to other places.", "ex": "Seattle is south of Vancouver and north of Portland."}, {"unit": 1, "term": "Spatial Pattern", "def": "The arrangement of places, features, or data across space.", "ex": "Restaurants may cluster near highways and shopping centers."}, {"unit": 1, "term": "Distance Decay", "def": "Interaction between places usually decreases as distance increases.", "ex": "People are more likely to shop nearby than two hours away."}, {"unit": 1, "term": "Time-Space Compression", "def": "Technology makes distant places feel closer by reducing travel or communication time.", "ex": "Video calls and air travel connect people quickly."}, {"unit": 1, "term": "Map Projection", "def": "A way of showing the round Earth on a flat map, always causing some distortion.", "ex": "Mercator distorts area near the poles."}, {"unit": 1, "term": "Scale of Analysis", "def": "The level at which data is studied, such as local, national, or global.", "ex": "A national map may hide neighborhood-level inequality."}, {"unit": 1, "term": "Choropleth Map", "def": "A thematic map that uses shading or color to show data by area.", "ex": "A map showing income by county is a choropleth map."}, {"unit": 1, "term": "Dot Density Map", "def": "A thematic map where dots represent a certain number of occurrences.", "ex": "Dots can show population distribution across a state."}, {"unit": 1, "term": "Thematic Map", "def": "A map that shows a specific theme or data pattern.", "ex": "A map of languages spoken by region is thematic."}, {"unit": 2, "term": "Total Fertility Rate", "def": "The average number of children a woman is expected to have in her lifetime.", "ex": "A TFR below replacement can lead to decline."}, {"unit": 2, "term": "Natural Increase Rate", "def": "Population growth from births minus deaths, not counting migration.", "ex": "High births and low deaths create a high NIR."}, {"unit": 2, "term": "Epidemiological Transition Model", "def": "A model showing how disease patterns change as countries develop.", "ex": "Developed countries often face chronic diseases more than infectious diseases."}, {"unit": 2, "term": "Malthusian Theory", "def": "The idea that population can grow faster than food supply, causing crisis.", "ex": "Malthus predicted famine if population outpaced resources."}, {"unit": 2, "term": "Neo-Malthusian", "def": "Modern concern that population growth may exceed resources like food, water, and energy.", "ex": "A Neo-Malthusian might warn about water shortages."}, {"unit": 2, "term": "Pronatalist Policy", "def": "A government policy encouraging people to have more children.", "ex": "Tax breaks or paid parental leave can encourage births."}, {"unit": 2, "term": "Antinatalist Policy", "def": "A government policy discouraging births to slow population growth.", "ex": "China's former one-child policy was antinatalist."}, {"unit": 2, "term": "Intervening Opportunity", "def": "A closer opportunity that causes a migrant to stop before the original destination.", "ex": "A migrant may stop in a closer city after finding work."}, {"unit": 2, "term": "Chain Migration", "def": "Migration that follows family or community links.", "ex": "One family member moves first, then relatives follow."}, {"unit": 2, "term": "Step Migration", "def": "Migration in stages rather than one long move.", "ex": "A migrant may move village to town to city."}, {"unit": 3, "term": "Acculturation", "def": "A group adopts some traits of another culture while keeping parts of its own.", "ex": "Immigrants may learn English while keeping home traditions."}, {"unit": 3, "term": "Assimilation", "def": "A group loses many original cultural traits and blends into a dominant culture.", "ex": "A family stops using its heritage language over generations."}, {"unit": 3, "term": "Syncretism", "def": "Blending cultural traits from different sources into something new.", "ex": "A holiday may blend Indigenous and Christian traditions."}, {"unit": 3, "term": "Ethnocentrism", "def": "Judging another culture by the standards of your own culture.", "ex": "Calling another culture strange because it is unfamiliar is ethnocentric."}, {"unit": 3, "term": "Cultural Relativism", "def": "Understanding a culture by its own values and context.", "ex": "A geographer asks what a tradition means to the people who practice it."}, {"unit": 3, "term": "Cultural Landscape", "def": "The visible imprint of human culture on the environment.", "ex": "Mosques, signs, farms, and street names show cultural landscape."}, {"unit": 3, "term": "Sequent Occupance", "def": "Cultural layers build up over time in one place.", "ex": "A city may show Indigenous, colonial, and modern influences."}, {"unit": 3, "term": "Dialect", "def": "A regional variation of a language.", "ex": "Different regions may use different words for the same object."}, {"unit": 3, "term": "Toponym", "def": "A place name that can reveal cultural history or power.", "ex": "Place names may reflect Indigenous languages or colonizers."}, {"unit": 3, "term": "Globalization", "def": "Increasing connections among places through trade, media, migration, and technology.", "ex": "K-pop and social media spread globally through globalization."}, {"unit": 4, "term": "Territoriality", "def": "The attempt by people or states to control space and territory.", "ex": "A country controls borders and resources within its territory."}, {"unit": 4, "term": "Colonialism", "def": "Control of a territory and people by a foreign power.", "ex": "European powers colonized much of Africa and Asia."}, {"unit": 4, "term": "Imperialism", "def": "Extending power through political, economic, or military control.", "ex": "A powerful state controlling another region's resources is imperialism."}, {"unit": 4, "term": "Supranationalism", "def": "States cooperate through an organization beyond one country.", "ex": "The European Union is supranational."}, {"unit": 4, "term": "Shatterbelt", "def": "A region caught between stronger powers and often experiencing conflict.", "ex": "Eastern Europe has often been described as a shatterbelt."}, {"unit": 4, "term": "Antecedent Boundary", "def": "A boundary drawn before an area is heavily settled.", "ex": "Some borders in sparsely populated areas were drawn before settlement expanded."}, {"unit": 4, "term": "Subsequent Boundary", "def": "A boundary drawn after settlement, often reflecting cultural patterns.", "ex": "A border drawn between language groups can be subsequent."}, {"unit": 4, "term": "Superimposed Boundary", "def": "A boundary forced on people by outside powers, often ignoring culture.", "ex": "Many colonial borders in Africa are superimposed."}, {"unit": 4, "term": "Relic Boundary", "def": "A former boundary that no longer functions but still affects the landscape.", "ex": "The Berlin Wall's path still influences Berlin."}, {"unit": 4, "term": "Self-Determination", "def": "The right of a nation or people to govern itself.", "ex": "A stateless nation may demand self-determination."}, {"unit": 5, "term": "Intensive Agriculture", "def": "Farming using lots of labor or investment on a small area.", "ex": "Wet rice farming often requires intensive labor."}, {"unit": 5, "term": "Extensive Agriculture", "def": "Farming using large areas of land with lower inputs per acre.", "ex": "Cattle ranching is often extensive agriculture."}, {"unit": 5, "term": "Pastoral Nomadism", "def": "Subsistence agriculture based on moving livestock to find pasture.", "ex": "Herders move goats or camels seasonally in dry regions."}, {"unit": 5, "term": "Shifting Cultivation", "def": "Land is cleared, farmed briefly, then left fallow.", "ex": "Slash-and-burn agriculture is shifting cultivation."}, {"unit": 5, "term": "Plantation Agriculture", "def": "Large-scale commercial farming of one crop, often in tropical regions.", "ex": "Coffee, sugar, or bananas may be grown on plantations."}, {"unit": 5, "term": "Bid-Rent Theory", "def": "Land value and land-use intensity usually decline with distance from the center.", "ex": "Downtown land is expensive, so it is used intensively."}, {"unit": 5, "term": "Commodity Chain", "def": "Steps involved in producing, processing, distributing, and selling a product.", "ex": "Coffee moves from farm to processor to exporter to store."}, {"unit": 5, "term": "Food Insecurity", "def": "Unreliable access to enough affordable and nutritious food.", "ex": "A family may be food insecure even if food exists nearby."}, {"unit": 5, "term": "Desertification", "def": "Land degradation in dry regions from drought, overgrazing, or poor farming.", "ex": "Farmland becoming less productive in the Sahel is desertification."}, {"unit": 5, "term": "GMO", "def": "A crop or organism whose genes have been altered for desired traits.", "ex": "Corn engineered to resist pests is a GMO."}, {"unit": 6, "term": "Redlining", "def": "Discriminatory lending practice that denied loans in minority neighborhoods.", "ex": "Redlining limited homeownership and wealth-building."}, {"unit": 6, "term": "Blockbusting", "def": "Real estate agents used racial fear to encourage white homeowners to sell cheaply.", "ex": "Agents then resold homes at higher prices to minority families."}, {"unit": 6, "term": "Filtering", "def": "Housing becomes available to lower-income residents as it ages.", "ex": "Older apartments may become cheaper over time."}, {"unit": 6, "term": "Concentric Zone Model", "def": "A city model with rings around the CBD.", "ex": "The transition zone is near the CBD in the model."}, {"unit": 6, "term": "Sector Model", "def": "A city model where growth extends outward in wedges along routes.", "ex": "Wealthy housing may stretch along a desirable corridor."}, {"unit": 6, "term": "Multiple Nuclei Model", "def": "A city model with several centers of activity instead of one CBD.", "ex": "Airports, universities, and malls can be separate nuclei."}, {"unit": 6, "term": "Latin American City Model", "def": "Urban model with strong CBD, elite spine, and peripheral informal settlements.", "ex": "Wealthy areas may extend outward from the CBD along a spine."}, {"unit": 6, "term": "Squatter Settlement", "def": "Informal housing built without legal title, often on the urban edge.", "ex": "Rapid rural-to-urban migration can create informal settlements."}, {"unit": 6, "term": "New Urbanism", "def": "Planning that promotes walkable, mixed-use neighborhoods.", "ex": "Homes, shops, schools, and parks are built close together."}, {"unit": 6, "term": "Zoning", "def": "Laws that regulate how land can be used.", "ex": "Zoning may separate residential, commercial, and industrial areas."}, {"unit": 7, "term": "GDP per Capita", "def": "GDP divided by population, used as an average economic measure.", "ex": "It compares average output per person between countries."}, {"unit": 7, "term": "Formal Economy", "def": "Economic activity legally registered and taxed.", "ex": "A worker with a recorded paycheck is in the formal economy."}, {"unit": 7, "term": "Informal Economy", "def": "Economic activity not officially recorded, regulated, or taxed.", "ex": "Street vending or cash day labor may be informal."}, {"unit": 7, "term": "Weber Least-Cost Theory", "def": "Industries locate where transportation, labor, and agglomeration costs are lowest.", "ex": "A factory may locate near raw materials to reduce shipping costs."}, {"unit": 7, "term": "Agglomeration", "def": "Clustering of businesses near each other for shared benefits.", "ex": "Tech companies cluster in Silicon Valley to share labor and ideas."}, {"unit": 7, "term": "Break-of-Bulk Point", "def": "A location where goods transfer between transportation modes.", "ex": "A port where cargo moves from ship to train is break-of-bulk."}, {"unit": 7, "term": "Export Processing Zone", "def": "An area with incentives to attract foreign manufacturing.", "ex": "Factories in an EPZ may assemble goods for export."}, {"unit": 7, "term": "Dependency Theory", "def": "Poor countries remain dependent because wealthy countries control trade and resources.", "ex": "A country exporting cheap raw materials may stay dependent."}, {"unit": 7, "term": "Microloan", "def": "A small loan given to entrepreneurs, often in lower-income countries.", "ex": "A small loan may help someone start a local business."}, {"unit": 7, "term": "Fair Trade", "def": "Trade approach aiming to give producers fairer wages and working conditions.", "ex": "Fair-trade coffee may pay farmers a higher price."}];
extraFlashcards.forEach(c=>{if(!flashcards.some(x=>x.unit===c.unit&&x.term===c.term)) flashcards.push(c);});
const moreCedFlashcards=[{"unit": 1, "term": "Absolute Distance", "def": "The exact measured distance between two places.", "ex": "Seattle to Spokane is about 280 miles by road."}, {"unit": 1, "term": "Relative Distance", "def": "Distance described by time, cost, or effort rather than miles.", "ex": "A place may feel far away if traffic makes the trip two hours."}, {"unit": 1, "term": "Distribution", "def": "The arrangement of something across space.", "ex": "Population can be clustered, dispersed, or linear."}, {"unit": 1, "term": "Density", "def": "The amount of something in a given area.", "ex": "Population density measures people per square mile or kilometer."}, {"unit": 1, "term": "Concentration", "def": "How close together or spread out features are in an area.", "ex": "Businesses may be highly concentrated downtown."}, {"unit": 1, "term": "Pattern", "def": "The geometric or regular arrangement of things in space.", "ex": "Homes along a road form a linear pattern."}, {"unit": 1, "term": "Clustering", "def": "A spatial pattern where features are grouped close together.", "ex": "Restaurants often cluster near shopping centers."}, {"unit": 1, "term": "Dispersal", "def": "A spatial pattern where features are spread out.", "ex": "Rural homes may be dispersed across farmland."}, {"unit": 1, "term": "Cartogram", "def": "A map that changes the size of areas based on data values.", "ex": "A population cartogram makes countries with more people appear larger."}, {"unit": 1, "term": "Reference Map", "def": "A map showing locations and boundaries for general navigation.", "ex": "A road map or political map is a reference map."}, {"unit": 1, "term": "Isoline Map", "def": "A thematic map using lines to connect equal values.", "ex": "Weather maps use isobars or contour maps use elevation lines."}, {"unit": 1, "term": "Mental Map", "def": "A person’s internal image of a place.", "ex": "A student’s mental map of school includes hallways and favorite places."}, {"unit": 1, "term": "Possibilism", "def": "The idea that humans can adapt to or modify the environment.", "ex": "Irrigation allows farming in dry areas."}, {"unit": 1, "term": "Environmental Determinism", "def": "The outdated idea that environment strictly determines human culture and development.", "ex": "Assuming climate alone explains a society’s success is environmental determinism."}, {"unit": 2, "term": "Arithmetic Density", "def": "Total population divided by total land area.", "ex": "A country with many people and a small area has high arithmetic density."}, {"unit": 2, "term": "Physiological Density", "def": "Population divided by arable land.", "ex": "Egypt has high physiological density because people cluster near the Nile’s arable land."}, {"unit": 2, "term": "Agricultural Density", "def": "Number of farmers divided by arable land.", "ex": "High agricultural density may show less mechanized farming."}, {"unit": 2, "term": "Doubling Time", "def": "How long it takes a population to double at its current growth rate.", "ex": "A country with rapid natural increase has a shorter doubling time."}, {"unit": 2, "term": "Infant Mortality Rate", "def": "Deaths of infants under age one per 1,000 live births.", "ex": "High IMR often indicates weaker health care or sanitation."}, {"unit": 2, "term": "Life Expectancy", "def": "Average number of years a person is expected to live.", "ex": "Life expectancy often rises with better health care and nutrition."}, {"unit": 2, "term": "Replacement Fertility", "def": "The fertility rate needed to keep population stable without migration, about 2.1.", "ex": "A TFR below 2.1 can eventually cause decline."}, {"unit": 2, "term": "Carrying Capacity", "def": "The maximum population an environment can support sustainably.", "ex": "Food and water supply can limit carrying capacity."}, {"unit": 2, "term": "Intervening Obstacle", "def": "A barrier that makes migration harder.", "ex": "A border, desert, cost, or visa rule can be an intervening obstacle."}, {"unit": 2, "term": "Forced Migration", "def": "Migration caused by coercion, danger, or lack of choice.", "ex": "Refugees fleeing war experience forced migration."}, {"unit": 2, "term": "Voluntary Migration", "def": "Migration by choice, often for jobs, education, or family.", "ex": "A student moving for college is voluntary migration."}, {"unit": 2, "term": "Internal Migration", "def": "Movement within one country.", "ex": "Moving from rural Kansas to Chicago is internal migration."}, {"unit": 2, "term": "International Migration", "def": "Movement across a country border.", "ex": "Moving from Mexico to the United States is international migration."}, {"unit": 2, "term": "Transnational Migration", "def": "Migration involving ongoing connections across borders.", "ex": "A migrant may work in one country while sending remittances home."}, {"unit": 2, "term": "Remittances", "def": "Money migrants send back to their home country or community.", "ex": "Remittances can support families and local economies."}, {"unit": 2, "term": "Guest Worker", "def": "A migrant allowed to work temporarily in another country.", "ex": "Seasonal agricultural workers may be guest workers."}, {"unit": 2, "term": "Ravenstein’s Laws", "def": "General migration principles, such as most migrants move short distances and economic reasons are common.", "ex": "Many migrants move first to nearby cities for work."}, {"unit": 3, "term": "Folk Culture", "def": "Traditional, local culture practiced by small, homogeneous groups.", "ex": "Handmade crafts or local music traditions can be folk culture."}, {"unit": 3, "term": "Popular Culture", "def": "Culture spread widely through mass media and globalization.", "ex": "Streaming music, fast fashion, and global sports are popular culture."}, {"unit": 3, "term": "Taboo", "def": "A restriction or behavior considered unacceptable by a culture.", "ex": "Food taboos may be linked to religion."}, {"unit": 3, "term": "Cultural Convergence", "def": "Cultures become more similar through interaction and globalization.", "ex": "Global fast-food chains can make urban landscapes look similar."}, {"unit": 3, "term": "Cultural Divergence", "def": "Cultures become less similar or protect differences.", "ex": "Language revival movements can encourage cultural divergence."}, {"unit": 3, "term": "Creolization", "def": "Blending languages or cultures into a new form.", "ex": "A creole language combines elements from multiple languages."}, {"unit": 3, "term": "Pidgin Language", "def": "A simplified language used for communication between groups with different languages.", "ex": "Trade can create pidgin languages."}, {"unit": 3, "term": "Language Family", "def": "A group of languages sharing a common origin.", "ex": "Indo-European is a major language family."}, {"unit": 3, "term": "Language Branch", "def": "A smaller group within a language family.", "ex": "Romance languages are a branch of Indo-European."}, {"unit": 3, "term": "Official Language", "def": "A language used by government for laws, education, or administration.", "ex": "Canada has English and French as official languages."}, {"unit": 3, "term": "Centrifugal Cultural Force", "def": "A cultural difference that divides people within a state.", "ex": "Language conflict can be a centrifugal cultural force."}, {"unit": 3, "term": "Centripetal Cultural Force", "def": "A shared cultural trait that unites people.", "ex": "A common national language can be centripetal."}, {"unit": 3, "term": "Placelessness", "def": "Loss of uniqueness in the cultural landscape.", "ex": "Chain stores can make different cities look the same."}, {"unit": 3, "term": "Gendered Space", "def": "A place shaped by gender roles or expectations.", "ex": "Some workplaces, homes, or public spaces reflect gendered norms."}, {"unit": 4, "term": "Stateless Nation", "def": "A nation that does not have its own sovereign state.", "ex": "Kurds are commonly used as an example of a stateless nation."}, {"unit": 4, "term": "Multinational State", "def": "A state containing more than one nation.", "ex": "The United Kingdom includes multiple national identities."}, {"unit": 4, "term": "Multistate Nation", "def": "A nation spread across more than one state.", "ex": "Koreans are divided between North Korea and South Korea."}, {"unit": 4, "term": "Autonomous Region", "def": "A region with some self-government inside a state.", "ex": "An autonomous region may control local education or language policy."}, {"unit": 4, "term": "Semi-Autonomous Region", "def": "A region with limited self-rule but not full independence.", "ex": "A semi-autonomous region has some local power within a larger state."}, {"unit": 4, "term": "Nationalism", "def": "Loyalty and devotion to a nation or national identity.", "ex": "Nationalism can unify a country or fuel independence movements."}, {"unit": 4, "term": "Irredentism", "def": "A movement to reclaim territory based on cultural or historical ties.", "ex": "A group may claim land across a border where people share its identity."}, {"unit": 4, "term": "Separatism", "def": "A movement by a group to break away from a state.", "ex": "A region seeking independence is separatist."}, {"unit": 4, "term": "Ethnonationalism", "def": "National identity based strongly on ethnicity.", "ex": "Ethnonationalism can intensify conflict in multinational states."}, {"unit": 4, "term": "Choke Point", "def": "A narrow strategic passage for transportation or trade.", "ex": "The Strait of Hormuz is a major oil shipping choke point."}, {"unit": 4, "term": "UNCLOS", "def": "International agreement defining maritime rights and zones.", "ex": "UNCLOS helps define territorial seas and exclusive economic zones."}, {"unit": 4, "term": "Exclusive Economic Zone", "def": "Ocean zone where a coastal state has rights to resources, usually up to 200 nautical miles.", "ex": "Countries control fishing and oil rights in their EEZs."}, {"unit": 4, "term": "Electoral Geography", "def": "Study of voting patterns and district boundaries.", "ex": "Gerrymandering is an electoral geography issue."}, {"unit": 4, "term": "Redistricting", "def": "Redrawing voting district boundaries.", "ex": "Districts are redrawn after census population changes."}, {"unit": 4, "term": "Reapportionment", "def": "Redistributing legislative seats based on population change.", "ex": "States can gain or lose House seats after the census."}, {"unit": 4, "term": "Democratization", "def": "Transition toward more democratic government.", "ex": "Free elections and expanded civil rights are signs of democratization."}, {"unit": 4, "term": "Neocolonialism", "def": "Indirect economic or political control after formal colonialism ends.", "ex": "A former colony may remain dependent on a wealthy country’s companies or loans."}, {"unit": 5, "term": "Domestication", "def": "The process of adapting plants or animals for human use.", "ex": "Wheat and cattle were domesticated for farming."}, {"unit": 5, "term": "First Agricultural Revolution", "def": "The shift from hunting and gathering to farming.", "ex": "Permanent settlements grew after people domesticated crops and animals."}, {"unit": 5, "term": "Second Agricultural Revolution", "def": "Agricultural improvements before/with industrialization that increased productivity.", "ex": "Crop rotation and better tools increased food supply in Europe."}, {"unit": 5, "term": "Third Agricultural Revolution", "def": "Modern agriculture using biotechnology, mechanization, and high-yield varieties.", "ex": "The Green Revolution is part of the Third Agricultural Revolution."}, {"unit": 5, "term": "Columbian Exchange", "def": "Transfer of plants, animals, people, and diseases between hemispheres after 1492.", "ex": "Potatoes moved from the Americas to Europe."}, {"unit": 5, "term": "Intensive Subsistence Agriculture", "def": "Labor-intensive farming on small plots mainly for household food.", "ex": "Wet rice farming in parts of Asia is intensive subsistence agriculture."}, {"unit": 5, "term": "Market Gardening", "def": "Small-scale commercial farming of fruits, vegetables, or flowers near markets.", "ex": "Truck farms often serve nearby urban areas."}, {"unit": 5, "term": "Mixed Crop and Livestock", "def": "Commercial farming combining crops and animals.", "ex": "Corn may feed livestock on the same farm."}, {"unit": 5, "term": "Mediterranean Agriculture", "def": "Farming suited to dry summers and mild wet winters.", "ex": "Olives, grapes, and citrus are Mediterranean crops."}, {"unit": 5, "term": "Aquaculture", "def": "Raising fish or seafood in controlled environments.", "ex": "Fish farms are a form of aquaculture."}, {"unit": 5, "term": "Double Cropping", "def": "Harvesting two crops from the same field in one year.", "ex": "Rice may be planted twice in warm wet climates."}, {"unit": 5, "term": "Fallow", "def": "Farmland left unused temporarily to restore fertility.", "ex": "A field may be left fallow after several harvests."}, {"unit": 5, "term": "Terrace Farming", "def": "Creating steps on hillsides to farm steep land.", "ex": "Rice terraces reduce erosion on slopes."}, {"unit": 5, "term": "Food Sovereignty", "def": "The right of people to control their own food systems.", "ex": "Communities may support local farms to increase food sovereignty."}, {"unit": 5, "term": "Sustainable Agriculture", "def": "Farming that maintains productivity while protecting soil, water, and ecosystems.", "ex": "Crop rotation and reduced chemical use support sustainability."}, {"unit": 6, "term": "World City", "def": "A city that serves as a major node in the global economy.", "ex": "New York, London, and Tokyo are world cities."}, {"unit": 6, "term": "Megacity", "def": "A metropolitan area with more than 10 million people.", "ex": "Tokyo and Delhi are megacities."}, {"unit": 6, "term": "Metacity", "def": "A very large urban area with more than 20 million people.", "ex": "Some of the world’s largest urban regions are metacities."}, {"unit": 6, "term": "Urban Hierarchy", "def": "Ranking of cities based on size and services.", "ex": "A small town offers fewer services than a regional city."}, {"unit": 6, "term": "Central Place Theory", "def": "Theory explaining the size and spacing of settlements based on services.", "ex": "Larger cities provide higher-order services to larger market areas."}, {"unit": 6, "term": "Range", "def": "The maximum distance people will travel for a good or service.", "ex": "People travel farther for a hospital than for milk."}, {"unit": 6, "term": "Threshold", "def": "The minimum population needed to support a service.", "ex": "A luxury store needs a large threshold population."}, {"unit": 6, "term": "Public Transportation", "def": "Shared transportation systems like buses, trains, or subways.", "ex": "Transit can reduce traffic and support smart growth."}, {"unit": 6, "term": "Infrastructure", "def": "Basic systems that support a city, such as roads, water, power, and transit.", "ex": "A city needs infrastructure to support growth."}, {"unit": 6, "term": "Brownfield", "def": "Abandoned or polluted industrial land that can be redeveloped.", "ex": "An old factory site may become housing after cleanup."}, {"unit": 6, "term": "Greenbelt", "def": "Protected open land around a city to limit sprawl.", "ex": "A greenbelt can preserve farmland and open space."}, {"unit": 6, "term": "Urban Renewal", "def": "Government-led redevelopment of urban areas.", "ex": "Urban renewal may improve buildings but can displace residents."}, {"unit": 6, "term": "Mixed-Use Development", "def": "Development combining residential, commercial, and sometimes office uses.", "ex": "Apartments above shops are mixed-use development."}, {"unit": 6, "term": "Inclusionary Zoning", "def": "Policy requiring or encouraging affordable housing in new development.", "ex": "A city may require some units in a new building to be affordable."}, {"unit": 6, "term": "Food Desert", "def": "An urban or rural area with limited access to affordable healthy food.", "ex": "A neighborhood without a grocery store may be a food desert."}, {"unit": 7, "term": "Sustainable Development", "def": "Development that meets current needs without limiting future generations.", "ex": "Renewable energy and education investments support sustainable development."}, {"unit": 7, "term": "Human Capital", "def": "Skills, education, and health of a workforce.", "ex": "Improving schools increases human capital."}, {"unit": 7, "term": "Gender Inequality Index", "def": "Measure of inequality between men and women in health, empowerment, and labor.", "ex": "High gender inequality can limit development."}, {"unit": 7, "term": "Commodity Dependence", "def": "Reliance on exporting a small number of raw materials.", "ex": "A country dependent on oil exports is vulnerable to price changes."}, {"unit": 7, "term": "New International Division of Labor", "def": "Global pattern where production is split across countries based on labor and costs.", "ex": "Design may occur in a core country while assembly occurs in a lower-wage country."}, {"unit": 7, "term": "Post-Fordist Production", "def": "Flexible production using specialized goods, technology, and just-in-time systems.", "ex": "A company customizes products rather than mass-producing one model."}, {"unit": 7, "term": "Fordist Production", "def": "Mass production using assembly lines and standardized goods.", "ex": "Automobile assembly lines are classic Fordist production."}, {"unit": 7, "term": "Just-in-Time Delivery", "def": "Production system where parts arrive right when needed to reduce inventory costs.", "ex": "A factory receives parts daily instead of storing large supplies."}, {"unit": 7, "term": "Maquiladora", "def": "Factory in Mexico near the U.S. border that assembles imported parts for export.", "ex": "Maquiladoras produce goods for U.S. markets."}, {"unit": 7, "term": "Multiplier Effect", "def": "Economic growth caused when one investment creates additional jobs and spending.", "ex": "A new factory can create jobs in restaurants and services nearby."}, {"unit": 7, "term": "Special Economic Zone", "def": "Area with special rules or incentives to attract business and investment.", "ex": "Lower taxes may attract factories to an SEZ."}, {"unit": 7, "term": "Foreign Direct Investment", "def": "Investment by a company or person in business operations in another country.", "ex": "A firm building a factory abroad is FDI."}, {"unit": 7, "term": "Tariff", "def": "A tax on imported goods.", "ex": "Tariffs can protect domestic industries but raise prices."}, {"unit": 7, "term": "Comparative Advantage", "def": "The ability to produce a good at lower opportunity cost than others.", "ex": "A country may specialize in crops it can produce efficiently."}, {"unit": 7, "term": "Renewable Energy", "def": "Energy from sources that naturally replenish.", "ex": "Solar, wind, and hydropower are renewable energy sources."}];
moreCedFlashcards.forEach(c=>{if(!flashcards.some(x=>x.unit===c.unit&&x.term===c.term)) flashcards.push(c);});

const extraByUnit={"1": ["Absolute Location", "Relative Location", "Spatial Pattern", "Distance Decay", "Time-Space Compression", "Map Projection", "Scale of Analysis", "Choropleth Map", "Dot Density Map", "Thematic Map"], "2": ["Total Fertility Rate", "Natural Increase Rate", "Epidemiological Transition Model", "Malthusian Theory", "Neo-Malthusian", "Pronatalist Policy", "Antinatalist Policy", "Intervening Opportunity", "Chain Migration", "Step Migration"], "3": ["Acculturation", "Assimilation", "Syncretism", "Ethnocentrism", "Cultural Relativism", "Cultural Landscape", "Sequent Occupance", "Dialect", "Toponym", "Globalization"], "4": ["Territoriality", "Colonialism", "Imperialism", "Supranationalism", "Shatterbelt", "Antecedent Boundary", "Subsequent Boundary", "Superimposed Boundary", "Relic Boundary", "Self-Determination"], "5": ["Intensive Agriculture", "Extensive Agriculture", "Pastoral Nomadism", "Shifting Cultivation", "Plantation Agriculture", "Bid-Rent Theory", "Commodity Chain", "Food Insecurity", "Desertification", "GMO"], "6": ["Redlining", "Blockbusting", "Filtering", "Concentric Zone Model", "Sector Model", "Multiple Nuclei Model", "Latin American City Model", "Squatter Settlement", "New Urbanism", "Zoning"], "7": ["GDP per Capita", "Formal Economy", "Informal Economy", "Weber Least-Cost Theory", "Agglomeration", "Break-of-Bulk Point", "Export Processing Zone", "Dependency Theory", "Microloan", "Fair Trade"]};
units.forEach(u=>{(extraByUnit[u.id]||[]).forEach(v=>{if(!u.vocab.includes(v))u.vocab.push(v);});});



let active="home";
let selectedUnit=1, selectedPrompt=0;
let answer="", showKey=false;
let qIndex=0, qFilter="All", selectedChoice="";
let stats={correct:0,total:0}, missedUnits={}, lastMissed=null;
let scaffoldAnswers={};
let visibleRewrite={};
let drillIndex=0, drillAnswer="", drillChecked=false;
let timedMode=false, timerSeconds=300, timerInterval=null;
let aiGrading=false, aiResult=null;
let unitView="review"; // "review" or "drills"
let flashUnit="All", flashIndex=0, flashFlipped=false;
let flashFrqAnswer="", flashFrqFeedback=null;
let termView="terms"; // "terms" or "flashcards"
let flashMode="need"; // "need", "new", "got", "all"
let flashProgress={};
try{flashProgress=JSON.parse((window.APStudyReliability?.storage||localStorage).getItem("aphgFlashProgress")||"{}");}catch(e){flashProgress={};}
let activeExam=0, examAnswers={}, examSubmitted=false, examFrqAnswers={}, examFrqFeedback={};
let modelMapView="models", selectedModel=0, selectedScale=0, modelAnswer="", modelFeedback=null, scaleAnswer="", scaleFeedback=null;
let interactiveScaleLevel="global";
let simExam=1, simPhase="intro", simMcqAnswers={}, simFrqAnswers={}, simFrqFeedback={}, simSubmitted=false, simRemaining=0, simTimer=null;
let readinessChecks={frqLabels:false,explainBecause:false,vocabTerm:false,mcqConfidence:false};
let adaptiveLevel=1; // 1=support, 2=developing, 3=AP challenge
let unitStats={};
try{unitStats=JSON.parse((window.APStudyReliability?.storage||localStorage).getItem("aphgUnitStats")||"{}");}catch(e){unitStats={};}
let adaptiveMode=false;
let masteryView="dashboard"; // dashboard, pyramids, mixed, exams
let pyramidDrillIndex=0, pyramidSelected="", pyramidFeedback=null;
let mixedFrqIndex=0, mixedAnswers={}, mixedFeedback=null;

const tabs=[
  ["home","🏠 Start Here"],
  ["quiz","📝 Practice Quiz"],
  ["frq","✍️ FRQ Coach"],
  ["terms","📖 Key Terms"],
  ["mastery","🏆 AP Mastery"],
  ["models","🗺️ Models & Maps"],
  ["plan","📅 Study Plan"]
];

function go(tab){active=tab;aiResult=null;render();}

function renderNav(){
  document.getElementById("nav").innerHTML=tabs.map(t=>
    `<button onclick="go('${t[0]}')" class="${active===t[0]?'active':''}">${t[1]}</button>`
  ).join("");
}

function updateCountdown(){
  const el=document.getElementById("countdown");
  if(el){
    el.innerHTML=`<b style="color:#fde68a">Date TBA</b><br><span style="font-size:12px">College Board has not published the 2027 APHG exam date yet.</span>`;
  }
}


function getWeakestUnit(){
  const weak=units.map(u=>({unit:u.id,name:u.name,missed:missedUnits["Unit "+u.id]||0,color:u.color})).sort((a,b)=>b.missed-a.missed);
  return weak[0] && weak[0].missed>0 ? weak[0] : null;
}

function readinessScore(){
  const quizScore=stats.total?Math.min(35,Math.round((stats.correct/stats.total)*35)):0;
  const volumeScore=Math.min(20,stats.total*2);
  const checkScore=Object.values(readinessChecks).filter(Boolean).length*10;
  const frqScore=aiResult&&aiResult.score?Math.min(5,aiResult.score*2):0;
  return Math.min(100,quizScore+volumeScore+checkScore+frqScore);
}

function readinessLevel(score){
  if(score>=80) return {label:"Ready to polish",box:"box-good",next:"Do timed practice and clean up weak vocabulary."};
  if(score>=55) return {label:"Getting close",box:"box-yellow",next:"Focus on your weakest unit and rewrite one FRQ part."};
  return {label:"Build points first",box:"box-warn",next:"Start with 10 MCQs and one scaffolded FRQ. Do not try to review everything at once."};
}

function setReadinessCheck(key,value){
  readinessChecks[key]=value;
  render();
}

function startWeakestUnit(){
  const weak=getWeakestUnit();
  const unit=weak?weak.unit:2;
  qFilter='Unit '+unit;
  adaptiveMode=false;
  qIndex=0;
  selectedChoice='';
  go('quiz');
}

function startAdaptivePractice(){
  qFilter='Adaptive';
  adaptiveMode=true;
  qIndex=0;
  selectedChoice='';
  go('quiz');
}

function startAdaptiveVocab(){
  const weak=getWeakestUnit();
  selectedUnit=weak?weak.unit:2;
  flashUnit=String(selectedUnit);
  flashMode='need';
  termView='flashcards';
  go('terms');
}

function startAdaptiveFRQ(){
  const weak=getWeakestUnit();
  const unit=weak?weak.unit:6;
  const idx=prompts.findIndex(p=>p.unit===unit);
  selectedPrompt=idx>=0?idx:0;
  answer=''; showKey=false; scaffoldAnswers={}; visibleRewrite={}; aiResult=null;
  go('frq');
}

function startTargetFRQ(){
  const weak=getWeakestUnit();
  const unit=weak?weak.unit:6;
  const idx=prompts.findIndex(p=>p.unit===unit);
  selectedPrompt=idx>=0?idx:5;
  answer='';
  showKey=false;
  scaffoldAnswers={};
  aiResult=null;
  go('frq');
}


function unitAccuracy(unitId){
  const label='Unit '+unitId;
  const s=unitStats[label]||{attempted:0,correct:0};
  if(!s.attempted) return null;
  return s.correct/s.attempted;
}
function flashUnitMastery(unitId){
  const cards=flashcards.filter(c=>c.unit===unitId);
  if(!cards.length)return 0;
  const got=cards.filter(c=>getFlashStatus(c)==='got').length;
  return got/cards.length;
}
function unitMastery(unitId){
  const acc=unitAccuracy(unitId);
  const vocab=flashUnitMastery(unitId);
  const s=unitStats['Unit '+unitId]||{attempted:0};
  const vocabCards=flashcards.filter(c=>c.unit===unitId);
  const vocabRated=vocabCards.filter(c=>getFlashStatus(c)!=='new').length;
  // Do not manufacture a precise mastery percentage before the student has evidence.
  if(s.attempted<3 && vocabRated<3) return null;
  let weight=0, total=0;
  if(acc!==null){ total+=acc*.65; weight+=.65; }
  if(vocabRated){ total+=vocab*.35; weight+=.35; }
  return Math.max(0,Math.min(100,Math.round((total/weight)*100)));
}
function overallMastery(){
  const scores=units.map(u=>unitMastery(u.id)).filter(v=>v!==null);
  return scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
}
function recommendedDifficulty(){
  const m=overallMastery();
  if(m===null)return {level:1,label:'Getting Started',desc:'Complete a few unit questions and flashcards so the app has real evidence to use.'};
  if(m>=78)return {level:3,label:'AP Challenge',desc:'More stimulus questions, model/map practice, and less support.'};
  if(m>=55)return {level:2,label:'Developing',desc:'Mixed MCQ + short FRQ parts with sentence frames.'};
  return {level:1,label:'Support Mode',desc:'Vocabulary, easier MCQs, and coached FRQ rewrites first.'};
}
function weakUnitOrder(){
  return units.map(u=>({unit:u,mastery:unitMastery(u.id),missed:missedUnits['Unit '+u.id]||0,flash:flashUnitMastery(u.id)}))
    .sort((a,b)=>(a.mastery??101)-(b.mastery??101) || b.missed-a.missed);
}
function adaptiveDeck(){
  const weak=weakUnitOrder().slice(0,3).map(x=>x.unit.id);
  let qs=quiz.filter(q=>weak.includes(Number(q[0].split(' ')[1])));
  if(!qs.length) qs=quiz.slice();
  if(adaptiveLevel===1) qs=qs.filter((q,i)=>i%3!==2);
  if(adaptiveLevel===3) qs=[...qs,...quiz.filter((q,i)=>i%5===0)];
  return qs.length?qs:quiz;
}
function getQuizSet(){
  if(qFilter==='Adaptive')return adaptiveDeck();
  return qFilter==='All'?quiz:quiz.filter(q=>q[0]===qFilter);
}
function personalizedPlanItems(){
  const rec=recommendedDifficulty();
  const weakest=weakUnitOrder().slice(0,3);
  const first=weakest[0];
  const plan=[];
  if(rec.level===1){
    plan.push({tag:'1. Build vocabulary',text:`Start with Unit ${first.unit.id} flashcards. Mark only truly memorized terms as Got it.`});
    plan.push({tag:'2. Coached MCQ',text:`Do 8 adaptive quiz questions. Read every explanation, even when correct.`});
    plan.push({tag:'3. One FRQ part',text:`Write only parts A-C for a matching FRQ. Use the rewrite button before trying the full FRQ.`});
  }else if(rec.level===2){
    plan.push({tag:'1. Target weak unit',text:`Practice Unit ${first.unit.id}: ${first.unit.name}. Do 10 MCQs, then one FRQ part.`});
    plan.push({tag:'2. Add stimulus practice',text:'Use Models & Maps and answer Identify → Describe → Explain for one visual.'});
    plan.push({tag:'3. Rewrite',text:'Rewrite one missed FRQ answer with an APHG vocab term and because/therefore.'});
  }else{
    plan.push({tag:'1. Timed AP set',text:'Take one AP Simulator section under time. Do not pause unless your teacher says so.'});
    plan.push({tag:'2. Error log',text:'For every missed MCQ, name the wrong concept and write the correct term in a because sentence.'});
    plan.push({tag:'3. Polish FRQ',text:'Practice stimulus FRQs and focus on limitations, scale of analysis, and real-world examples.'});
  }
  return plan;
}
function personalizedCoachHtml(){
  const rec=recommendedDifficulty();
  adaptiveLevel=rec.level;
  const overall=overallMastery();
  const overallDisplay=overall===null?"Not enough evidence":overall+"%";
  const weakest=weakUnitOrder().slice(0,3);
  return `<section class="card">
    <h2>🧭 Personalized AP Plan</h2>
    <p>This plan adjusts from quiz misses and flashcard progress saved on this device.</p>
    <div class="readiness-meter"><div class="readiness-fill" style="width:${overall===null?0:overall}%"></div></div>
    <div class="box-info"><b>${overallDisplay} · ${rec.label}</b><p>${rec.desc}</p></div>
    <div class="coach-grid">
      <div class="coach-card"><b>${weakest[0]?('Unit '+weakest[0].unit.id):'—'}</b><span>top priority</span></div>
      <div class="coach-card"><b>${rec.label}</b><span>difficulty</span></div>
      <div class="coach-card"><b>${stats.total}</b><span>MCQs tried</span></div>
      <div class="coach-card"><b>${Object.values(flashProgress).filter(v=>v==='got').length}</b><span>vocab mastered</span></div>
    </div>
    <h3>Your next 3 moves</h3>
    ${personalizedPlanItems().map(x=>`<div class="plan-step"><span class="tag">${x.tag}</span><p>${x.text}</p></div>`).join('')}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      <button class="btn-primary" onclick="startAdaptivePractice()">Start adaptive quiz</button>
      <button class="btn-secondary" onclick="startAdaptiveVocab()">Practice weakest vocab</button>
      <button class="btn-secondary" onclick="startAdaptiveFRQ()">Practice matching FRQ</button>
    </div>
    <h3>Unit mastery snapshot</h3>
    ${units.map(u=>{const m=unitMastery(u.id);const shown=m===null?"Need data":m+"%";return `<div class="mastery-row"><b>Unit ${u.id}</b><div class="mastery-bar"><div class="mastery-fill" style="width:${m===null?0:m}%"></div></div><span>${shown}</span></div>`;}).join('')}
  </section>`;
}

function readinessDashboardHtml(){
  const score=readinessScore();
  const level=readinessLevel(score);
  const weak=getWeakestUnit();
  const quizPct=stats.total?Math.round(stats.correct/stats.total*100):null;
  const checked=Object.values(readinessChecks).filter(Boolean).length;
  const targetUnit=weak?`Unit ${weak.unit}: ${weak.name}`:'Unit 2: Population & Migration';
  return `<section class="card">
    <h2>🎯 Pass-Ready Dashboard</h2>
    <p>This now gives students a quick diagnosis and a next action. It updates as they quiz and self-check.</p>

    <div class="readiness-meter" aria-label="Readiness score"><div class="readiness-fill" style="width:${score}%"></div></div>
    <div class="${level.box}" style="margin-bottom:12px">
      <b>${score}% — ${level.label}</b>
      <p style="margin-top:6px">${level.next}</p>
    </div>

    <div class="readiness-grid">
      <div class="readiness-tile"><b>${stats.total}</b><span>MCQs tried</span></div>
      <div class="readiness-tile"><b>${quizPct===null?'—':quizPct+'%'}</b><span>quiz accuracy</span></div>
      <div class="readiness-tile"><b>${checked}/4</b><span>FRQ habits checked</span></div>
    </div>

    <div class="readiness-action">
      <b>Recommended next step</b>
      <p>Target: <b>${targetUnit}</b></p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
        <button class="btn-primary btn-sm" onclick="startAdaptivePractice()">Adaptive quiz</button>
        <button class="btn-secondary btn-sm" onclick="startWeakestUnit()">Quiz this unit</button>
        <button class="btn-secondary btn-sm" onclick="startTargetFRQ()">Write a matching FRQ</button>
      </div>
    </div>

    <div class="readiness-action">
      <b>FRQ habit check</b>
      <p style="font-size:14px;color:#475569">Students click these honestly before the exam. Each “yes” raises the readiness score.</p>
      <div class="readiness-checks">
        ${readinessCheckButton('frqLabels','I can label every FRQ part A, B, C, D.')}
        ${readinessCheckButton('explainBecause','I can use because/therefore on every explain prompt.')}
        ${readinessCheckButton('vocabTerm','I can use at least one APHG vocabulary word in an answer.')}
        ${readinessCheckButton('mcqConfidence','I can explain why a wrong MCQ answer is wrong.')}
      </div>
    </div>

    <div class="mini-progress-row"><span>Built-in practice</span><b>${quiz.length} MCQs · ${prompts.length} FRQs · ${units.length} unit reviews</b></div>
  </section>`;
}

function readinessCheckButton(key,label){
  const val=readinessChecks[key];
  return `<button class="check-btn ${val?'done':'notyet'}" onclick="setReadinessCheck('${key}',${!val})">${val?'✅':'⬜'} ${label}</button>`;
}

// HOME PAGE (single implementation; legacy duplicate removed)

// Stable answer shuffling so the correct answer is not always first.
// The same question keeps the same order while it is on screen.
function hashString(str){
  let h=2166136261;
  for(let i=0;i<str.length;i++){
    h^=str.charCodeAt(i);
    h=Math.imul(h,16777619);
  }
  return h>>>0;
}
function seededShuffle(arr,seedText){
  const a=[...arr];
  let seed=hashString(seedText);
  for(let i=a.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=seed%(i+1);
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function getQuizChoices(q,index,filter){
  return seededShuffle(q[2], `${filter}-${index}-${q[1]}`);
}

function quizPage(){
  const qs=getQuizSet();
  const q=qs[qIndex%qs.length];
  const quizChoices=getQuizChoices(q,qIndex%qs.length,qFilter);
  const pct=stats.total?Math.round(stats.correct/stats.total*100):0;
  return `<main>
  <div class="grid2">
  <section class="card">
    <h2>📝 Practice Quiz</h2>
    <p>Practice across all 7 units. Choose <b>Adaptive</b> to target weak units and adjust difficulty automatically. Some questions include maps, charts, tables, or other geographic evidence.</p>
    ${qFilter==='Adaptive'?`<div class="box-info"><b>Adaptive mode:</b> ${recommendedDifficulty().label} <span class="difficulty-chip">${recommendedDifficulty().desc}</span></div>`:''}
    <div class="quiz-meta">
      <span class="score-badge">Score: ${stats.correct}/${stats.total}${stats.total?` (${pct}%)`:''}</span>
      ${timedMode?`<div class="timer-bar" id="timerBox" style="display:inline-block;padding:8px 16px">${timerText()}</div><button class="btn-sm btn-secondary" onclick="stopTimer()">Stop timer</button>`:`<button class="btn-sm btn-primary" onclick="startTimer()">⏱ Start 5-min timed set</button>`}
    </div>
    <div class="filter-row">
      ${["Adaptive","All",...units.map(u=>"Unit "+u.id)].map(f=>
        `<button class="filter-btn ${f===qFilter?'active':''}" onclick="qFilter='${f}';qIndex=0;selectedChoice='';render()">${f}</button>`
      ).join("")}
    </div>

    <div class="quiz-question">
      <span class="pill" style="background:#e0e7ff;color:#3730a3;margin-bottom:10px;display:inline-block">${q[0]}</span>
      ${q.stimulus?`<div class="box-info quiz-stimulus" aria-label="Question stimulus">${q.stimulus}</div>`:''}
      <h3>${q[1]}</h3>
      ${quizChoices.map(c=>`
        <button class="choice-btn ${selectedChoice?(c===q[3]?'correct':selectedChoice===c?'wrong':''):''}"
          onclick="chooseAnswer('${c.replace(/'/g,"\\'")}')"
          ${selectedChoice?'disabled':''}>
          ${c}
        </button>`).join("")}
    </div>

    ${selectedChoice?`
    <div class="explain-box ${selectedChoice===q[3]?'explain-good':'explain-bad'}">
      <b>${selectedChoice===q[3]?'✅ Correct!':'❌ The correct answer was: '+q[3]}</b>
      <p style="margin-top:6px">${q[4]}</p>
    </div>`:``}

    ${selectedChoice&&selectedChoice!==q[3]?`
    <div class="reflection">
      <span class="why-label">Why did I get this wrong? (helps you study smarter)</span>
      <div class="why-btns">
        <button class="why-btn" onclick="logReason('Did not know the vocabulary')">Didn't know the vocab</button>
        <button class="why-btn" onclick="logReason('Confused two concepts')">Confused two concepts</button>
        <button class="why-btn" onclick="logReason('Misread the question')">Misread the question</button>
        <button class="why-btn" onclick="logReason('Guessed')">I guessed</button>
      </div>
    </div>
    <div class="box-yellow" style="margin-top:10px">
      <b>Turn this into FRQ practice:</b><br>
      <p style="margin-top:6px;font-size:15px">In 1–2 sentences, explain the correct answer using <b>because</b> and one APHG vocabulary word:</p>
      <textarea class="answer-textarea" style="min-height:80px;margin-top:8px" placeholder="Write your explanation here..."></textarea>
    </div>`:``}

    <div style="margin-top:14px;display:flex;gap:10px">
      <button class="btn-primary" onclick="nextQ()">${selectedChoice?'Next question →':'Skip →'}</button>
      ${selectedChoice&&selectedChoice!==q[3]?`<button class="btn-secondary" onclick="selectedUnit=${parseInt(q[0].split(' ')[1])};go('terms')">Review ${q[0]} terms</button>`:''}
    </div>
  </section>

  <section class="card">
    <h2>📊 Your weak spots</h2>
    ${weakSpotsHtml()}
    <div style="margin-top:16px">
      <h3>Task verb reminders</h3>
      ${verbs.map(v=>`
        <div style="background:#f8fafc;border:1px solid #dde3ed;border-radius:12px;padding:12px;margin:8px 0">
          <b style="color:#0f172a">${v[0]}</b>
          <p style="font-size:14px;margin:4px 0;color:#374151">${v[1]}</p>
          <p style="font-size:13px;color:#6366f1;font-style:italic">Example: ${v[2]}</p>
        </div>`).join("")}
    </div>
  </section>
  </div>
  </main>`;
}

function weakSpotsHtml(){
  const weak=units.map(u=>({unit:u.id,name:u.name,missed:missedUnits["Unit "+u.id]||0,color:u.color})).filter(x=>x.missed>0).sort((a,b)=>b.missed-a.missed);
  if(!weak.length) return `<div class="box-info">Answer some quiz questions and your weak spots will show up here.</div>`;
  return `<div style="display:grid;gap:8px">
    ${weak.map(w=>`
      <div style="background:#f8fafc;border:1px solid #dde3ed;border-radius:14px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <span><b style="color:${w.color}">Unit ${w.unit}: ${w.name}</b><br><span style="font-size:13px;color:#64748b">${w.missed} missed</span></span>
        <div style="display:flex;gap:8px">
          <button class="btn-sm btn-secondary" onclick="selectedUnit=${w.unit};go('terms')">Review</button>
          <button class="btn-sm btn-secondary" onclick="qFilter='Unit ${w.unit}';qIndex=0;selectedChoice='';go('quiz')">Quiz it</button>
        </div>
      </div>`).join("")}
  </div>`;
}


function toggleRewrite(letter){visibleRewrite[letter]=!visibleRewrite[letter];render();}
function rubricForPart(part){
  const verb=part[1];
  const base={
    Identify:'Earns 1 point for naming the correct term, process, model, indicator, or example. No full sentence is required.',
    Define:'Earns 1 point for giving an accurate meaning in your own words. Do not define the term by repeating the same word.',
    Describe:'Earns 1 point for giving one accurate characteristic, pattern, effect, or example connected to the prompt.',
    Explain:'Earns 1 point for accurate cause and effect. Use because, therefore, due to, or this leads to.',
    Apply:'Earns 1 point for using the concept correctly in the specific scenario or in a real-world example.',
    Evaluate:'Earns 1 point for naming a realistic policy/solution/judgment AND explaining why it would work.'
  };
  return base[verb]||'Earns 1 point for answering the task directly with accurate APHG content.';
}
function rewriteModel(part){return part[0]+'. '+part[3];}
function rewriteButtonHtml(part){
  const open=!!visibleRewrite[part[0]];
  return `<div style="margin-top:10px"><button class="btn-secondary btn-sm" onclick="toggleRewrite('${part[0]}')">${open?'Hide rewrite':'Show me how to rewrite'}</button>${open?`<div class="part-fix" style="margin-top:8px"><b>Strong rewrite/model:</b><br>${rewriteModel(part)}</div>`:''}</div>`;
}
function rubricMiniHtml(part){
  return `<div class="box-info" style="margin-top:8px"><b>Rubric: 1 possible point</b><p>${rubricForPart(part)}</p><p style="font-size:14px"><b>Common miss:</b> ${commonMiss(part[1])}</p></div>`;
}
function commonMiss(verb){
  if(verb==='Identify')return 'Writing a long vague sentence instead of naming the specific concept.';
  if(verb==='Define')return 'Using the term inside the definition without explaining what it means.';
  if(verb==='Describe')return 'Explaining why instead of giving a clear what/where/pattern detail.';
  if(verb==='Explain')return 'Giving a fact without explaining how it produces an effect.';
  if(verb==='Apply')return 'Giving a definition only, without connecting it to the scenario.';
  if(verb==='Evaluate')return 'Naming a policy but not explaining why it would reduce the problem.';
  return 'Being too vague for an AP reader to award the point.';
}
function frqPage(){
  const p=prompts[selectedPrompt];
  return `<main>
  <div class="grid2">
  <section class="card">
    <h2>✍️ FRQ Coach</h2>
    <p><b>Goal:</b> Practice earning FRQ points one part at a time. Read the scenario first, then answer each lettered task separately.</p>

    <div class="box-info" style="margin:12px 0">
      <b>What students are being asked to do:</b>
      <p>This is not asking for one long essay. It is asking for short, labeled answers. Each letter is usually worth one point.</p>
    </div>

    <label style="display:block;font-weight:bold;margin:12px 0 6px">Choose a prompt:</label>
    <select class="frq-select" onchange="selectedPrompt=Number(this.value);answer='';showKey=false;scaffoldAnswers={};aiResult=null;visibleRewrite={};render()">
      ${prompts.map((x,i)=>`<option value="${i}" ${i===selectedPrompt?'selected':''}>Unit ${x.unit}: ${x.title}</option>`).join("")}
    </select>

    <div class="scenario-box">
      <b style="display:block;color:#0c4a6e;margin-bottom:6px">📍 Scenario</b>
      <p>${p.scenario}</p>
    </div>

    <div class="box-yellow">
      <b>How to write this FRQ — read before you write</b>
      <ol style="padding-left:18px;margin-top:8px;line-height:1.9">
        <li>Label each part: <b>A.</b> through <b>G.</b></li>
        <li><b>Identify:</b> One word or phrase. Short is fine.</li>
        <li><b>Define:</b> Say what the term means in your own words.</li>
        <li><b>Describe:</b> Give one clear detail, example, or characteristic.</li>
        <li><b>Explain:</b> <em>Must</em> use <b>because</b>, <b>therefore</b>, or <b>this leads to</b>.</li>
        <li>Add at least one APHG vocabulary term.</li>
      </ol>
    </div>

    ${sentenceBankHtml()}

    <h3>What you are answering</h3>
    <p style="font-size:14px;color:#475569;margin-bottom:8px">Use this checklist before writing. Each row tells you exactly what the question wants.</p>
    ${p.parts.map(x=>`
    <div class="frq-task-card">
      <b>Part ${x[0]} — ${x[1]}: ${x[2]}</b>
      <div class="frq-steps">
        <div class="frq-step"><b>1. Task verb</b>${rubricRule(x[1])}</div>
        <div class="frq-step"><b>2. Sentence frame</b>${frame(x[1])}</div>
        <div class="frq-step"><b>3. Earn the point by...</b>${pointTip(x[1])}</div>
      </div>
      ${rubricMiniHtml(x)}
      ${rewriteButtonHtml(x)}
    </div>`).join("")}

    <h3 style="margin-top:18px">Build your answer — one point at a time</h3>
    <p style="font-size:14px;color:#475569;margin-bottom:8px">Students should write one short answer per box. The app will combine them into a full FRQ response.</p>
    <div class="scaffold-grid">
      ${p.parts.map(x=>`
      <div class="scaffold-box">
        <label>${x[0]}. ${x[1]} — <span style="font-style:italic;font-weight:normal">${frame(x[1])}</span></label>
        <textarea oninput="updateScaffold('${x[0]}',this.value);window.saveClassicFrqDraft?.()" placeholder="Write part ${x[0]} here...">${htmlEscape(scaffoldAnswers[x[0]]||"")}</textarea>
        <div style="font-size:13px;color:#475569;margin-top:6px"><b>Rubric:</b> ${rubricForPart(x)}</div>
        ${rewriteButtonHtml(x)}
      </div>`).join("")}
    </div>
    <button class="btn-secondary" onclick="buildFromScaffold()">⬇ Build my full answer from above</button>

    <h3 style="margin-top:18px">Your full answer</h3>
    <textarea class="answer-textarea" id="mainAnswer" oninput="answer=this.value;window.saveClassicFrqDraft?.()" placeholder="Write your full answer here. Label A through G. Use because for explain parts.">${htmlEscape(answer)}</textarea>

    <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn-ai" onclick="gradeWithAI()">Check my answer</button>
      <button class="btn-secondary" onclick="showKey=!showKey;answer=document.getElementById('mainAnswer')?.value||answer;render()">${showKey?'Hide sample answer':'Show sample answer'}</button>
    </div>
  </section>

  <section class="card">
    <h2>📊 Feedback</h2>
    <div id="feedbackArea">${feedbackHtml()}</div>
    ${showKey?modelAnswerHtml():''}

    <div style="margin-top:18px">
      <h3>1-Point Drills</h3>
      <p style="font-size:14px;color:#475569;margin-bottom:10px">Not ready for a full FRQ? Practice one point at a time.</p>
      ${drillHtml()}
    </div>
  </section>
  </div>
  </main>`;
}

function frame(verb){
  if(verb==="Identify") return "One example is ___.";
  if(verb==="Define") return "___ means ___.";
  if(verb==="Describe") return "One characteristic is ___.";
  return "___ happens because ___, which leads to ___.";
}

function rubricRule(verb){
  if(verb==="Identify") return "Name the correct term, example, or concept. One word or phrase can earn the point.";
  if(verb==="Define") return "Give an accurate meaning. Don't just repeat the word.";
  if(verb==="Describe") return "Give a clear detail, characteristic, or example that shows what it looks like in the real world.";
  if(verb==="Explain") return "Show how a cause produces an effect. Words such as 'because' can help, but no particular connector word is required.";
  return "Answer the task directly with accurate APHG content.";
}

function pointTip(verb){
  if(verb==="Identify") return "Write the correct APHG term or a specific example.";
  if(verb==="Define") return "Say what it means in plain language, then stop.";
  if(verb==="Describe") return "Give one accurate characteristic or real-world example.";
  if(verb==="Explain") return "Clearly connect an accurate cause to its effect.";
  return "Answer directly using the scenario and an APHG word.";
}

function currentFrqTasksHtml(){
  const p=prompts[selectedPrompt];
  return p.parts.map(x=>`Part ${x[0]} asks you to ${x[1].toLowerCase()}: ${x[2]}`).join("\n");
}

function updateScaffold(letter,value){scaffoldAnswers[letter]=value;}

function buildFromScaffold(){
  const p=prompts[selectedPrompt];
  answer=p.parts.map(part=>{
    const l=part[0],val=(scaffoldAnswers[l]||"").trim();
    if(!val)return "";
    return l+". "+val;
  }).filter(Boolean).join("\n");
  window.saveClassicFrqDraft?.();
  render();
}

function feedbackHtml(){
  if(aiGrading) return `<div class="ai-loading"><br>Checking your answer…<br><br>This check runs on your device.</div>`;
  if(aiResult) return aiResultHtml(aiResult);
  return `<div class="box-info">
    <b>Two ways to get feedback:</b><p style="margin-top:8px;font-size:14px"><strong>About this checker:</strong> It uses built-in rubric rules and keyword/cause-effect checks in your browser. It is not an AI model and is not an official College Board score.</p>
    <p style="margin-top:8px">1. Click <b>"Check my answer"</b> for point-by-point feedback from the built-in rubric checker.</p>
    <p style="margin-top:6px">2. Click <b>"Show sample answer"</b> to compare your answer to a model response.</p>
    <p style="margin-top:12px;font-size:14px;color:#1e3a8a">Write your answer first, then grade it.</p>
  </div>
  <div class="box-yellow" style="margin-top:12px">
    <b>Quick self-check while you write:</b>
    <ol style="padding-left:18px;margin-top:8px;line-height:1.9;font-size:15px">
      <li>Did I answer every part (A through G)?</li>
      <li>Did I label each part?</li>
      <li>Did I match the task verb (identify vs. define vs. explain)?</li>
      <li>Did I use because/therefore for explain parts?</li>
      <li>Did I use at least one APHG vocab term?</li>
    </ol>
  </div>`;
}

function aiResultHtml(result){
  const totalEarned=result.parts.filter(p=>p.earned).length;
  const total=result.parts.length;
  const pct=Math.round(totalEarned/total*100);
  const circleColor=pct>=75?'#16a34a':pct>=50?'#d97706':'#dc2626';
  return `<div class="ai-result">
    <div class="score-circle" style="color:${circleColor};border-color:${circleColor}">
      ${totalEarned}<small>/${total}</small>
    </div>
    <p style="text-align:center;color:#475569;font-size:14px;margin-bottom:14px">Estimated points earned</p>
    ${result.warnings&&result.warnings.length?`<div class="box-yellow" style="margin-bottom:12px"><b>Common mistake coach:</b><ul style="padding-left:18px;margin-top:6px">${result.warnings.slice(0,4).map(w=>`<li>${w}</li>`).join("")}</ul></div>`:""}
    ${result.parts.map(p=>`
    <div class="part-result ${p.earned?'part-earned':'part-missing'}">
      <div class="verdict">${p.earned?'✅':'❌'} Part ${p.letter} (${p.verb}): ${p.earned?'Earns the point':'Needs work'}</div>
      <p style="font-size:15px">${p.feedback}</p>
      ${!p.earned?`<div class="part-fix"><b>How to fix it:</b> ${p.fix}</div>`:''}
    </div>`).join("")}
    <div class="box-${pct>=75?'good':pct>=50?'yellow':'warn'}" style="margin-top:12px">
      <b>Overall:</b> ${result.overall}
    </div>
    <button class="btn-secondary" style="margin-top:12px;width:100%" onclick="aiResult=null;render()">Clear feedback and try again</button>
  </div>`;
}

function sentenceBankHtml(){
  const starters=[
    "The term ___ means ___.",
    "One example is ___ because ___.",
    "This pattern occurs because ___.",
    "This leads to ___ because ___.",
    "A positive effect is ___, while a negative effect is ___.",
    "This connects to AP Human Geography because ___."
  ];
  return '<div class="box-info" style="margin-top:12px"><b>Sentence starter bank</b><div class="starter-bank">'+
    starters.map(s=>'<div class="starter-card">'+s+'</div>').join('')+
    '</div></div>';
}

function normalizeText(text){return (text||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();}
function partText(letter, full){
  const source=full||'';
  const re=new RegExp('(?:^|\\n)\\s*'+letter+'\\s*[\\).:-]\\s*([\\s\\S]*?)(?=(?:\\n\\s*[A-Z]\\s*[\\).:-])|$)','i');
  const m=source.match(re);
  return m?m[1].trim():source;
}
function keywordHits(student, model){
  const stop=new Set(['the','and','or','to','of','in','a','an','is','are','it','this','that','with','from','for','one','as','by','on','be','can','could','would','may','more','less','into','their','its','has','have','had','such']);
  const s=new Set(normalizeText(student).split(' ').filter(w=>w.length>3&&!stop.has(w)));
  const words=normalizeText(model).split(' ').filter(w=>w.length>3&&!stop.has(w));
  const unique=[...new Set(words)];
  const hits=unique.filter(w=>s.has(w));
  return {hits,needed:unique.slice(0,8)};
}
function checkMistakes(fullAnswer, prompt){
  const warnings=[];
  const lower=(fullAnswer||'').toLowerCase();
  prompt.parts.forEach(part=>{
    const txt=partText(part[0], fullAnswer);
    if(!new RegExp('(^|\\n)\\s*'+part[0]+'\\s*[\\).:-]','i').test(fullAnswer)) warnings.push('Part '+part[0]+': label it clearly as '+part[0]+'.');
    if(part[1]==='Explain' && !/because|therefore|this leads to|as a result|due to|so that|which causes|which leads/i.test(txt)) warnings.push('Part '+part[0]+': add because/therefore to show cause and effect.');
    if(txt.trim().split(/\s+/).filter(Boolean).length<4) warnings.push('Part '+part[0]+': write a little more so the grader can see your thinking.');
  });
  if(!/gentrification|dtm|demographic|diffusion|devolution|sovereignty|von thünen|hdi|rostow|wallerstein|outsourcing|urban|migration|population|market|core|periphery|region|site|situation|cbd|sprawl|state|nation/i.test(lower)) warnings.push('Add at least one APHG vocabulary word.');
  return warnings;
}
function localGradeFRQ(fullAnswer, prompt){
  const warnings=checkMistakes(fullAnswer, prompt);
  const parts=prompt.parts.map(part=>{
    const txt=partText(part[0], fullAnswer);
    const wc=txt.trim().split(/\s+/).filter(Boolean).length;
    const kh=keywordHits(txt, part[3]);
    const hasCause=/because|therefore|this leads to|as a result|due to|so that|which causes|which leads/i.test(txt);
    const hasEnough=part[1]==='Identify'?wc>=1:part[1]==='Define'?wc>=4:wc>=6;
    const promptKeyword=normalizeText(part[2]).split(' ').find(w=>w.length>5)||'zzzz';
    const contentOK=kh.hits.length>=1 || normalizeText(txt).includes(promptKeyword);
    const earned=hasEnough && contentOK && (part[1]!=='Explain' || hasCause);
    let feedback=earned?'This likely earns the point: it answers the task and includes enough APHG content.':'This may not earn the point yet.';
    if(!earned){
      if(!hasEnough) feedback+=' It is too short or vague.';
      if(part[1]==='Explain'&&!hasCause) feedback+=' It needs cause-and-effect language.';
      if(!contentOK) feedback+=' It needs a clearer APHG term, example, or detail.';
    }
    const fix=earned?'':'Try this frame: '+frame(part[1])+' Model idea: '+part[3];
    return {letter:part[0],verb:part[1],earned,feedback,fix};
  });
  const earnedCount=parts.filter(p=>p.earned).length;
  const missing=parts.filter(p=>!p.earned).map(p=>p.letter).join(', ')||'none';
  return {parts,overall:(earnedCount===parts.length?'Strong work. Now make it tighter and more specific.':'Focus first on part(s) '+missing+'. Rewrite those using the sentence frame and the sample idea.')+' Common mistake check: '+(warnings.length?warnings[0]:'No major format warning found.'),score:earnedCount,warnings};
}

async function gradeWithAI(){
  const p=prompts[selectedPrompt];
  const ta=document.getElementById("mainAnswer");
  if(ta) answer=ta.value;
  if(!answer.trim()){alert("Write your answer first, then click Grade.");return;}
  aiGrading=true;aiResult=null;
  document.getElementById("feedbackArea").innerHTML='<div class="ai-loading"><br>Checking your answer…<br><br>Checking labels, task verbs, examples, and cause/effect.</div>';
  await new Promise(r=>setTimeout(r,250));
  aiResult=localGradeFRQ(answer,p);
  aiGrading=false;
  render();
}

function modelAnswerHtml(){
  const p=prompts[selectedPrompt];
  return `<div class="model-answer">
    <h3>Sample point-earning answers</h3>
    <p style="font-size:14px;margin-bottom:12px;color:#164e63">This is one possible correct answer. Yours can be different and still earn points.</p>
    ${p.parts.map(x=>`
    <div style="margin:12px 0">
      <b>${x[0]}. ${x[1]}:</b> <mark>${x[3]}</mark>
    </div>`).join("")}
    <p style="font-size:14px;margin-top:12px;color:#164e63">Notice: explain answers use cause-and-effect language. That is the most common thing struggling writers miss.</p>
  </div>`;
}

function drillHtml(){
  const d=drills[drillIndex%drills.length];
  const lower=drillAnswer.toLowerCase();
  const hasBecause=/because|therefore|this leads to|as a result|due to/.test(lower);
  const hasWords=drillAnswer.trim().split(/\s+/).filter(Boolean).length>=5;
  const ok=d[0]==="Explain"?hasBecause&&hasWords:hasWords;
  return `<div style="background:#f8fafc;border:1px solid #dde3ed;border-radius:16px;padding:16px">
    <span class="pill" style="background:#e0e7ff;color:#3730a3">${d[1]} · ${d[0]}</span>
    <div class="drill-prompt">${d[2]}</div>
    <textarea class="answer-textarea" style="min-height:90px" oninput="drillAnswer=this.value" placeholder="${d[0]==='Explain'?'Use because or therefore in your answer.':'Write a short, clear answer.'}">${drillAnswer}</textarea>
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn-primary btn-sm" onclick="drillChecked=true;render()">Check this point</button>
      <button class="btn-secondary btn-sm" onclick="drillIndex++;drillAnswer='';drillChecked=false;render()">Next drill</button>
    </div>
    ${drillChecked?`
    <div class="${ok?'box-good':'box-warn'}" style="margin-top:10px">
      <b>${ok?'✅ Likely earns the point!':'❌ Not yet.'}</b>
      ${!ok?`<p style="margin-top:6px">${d[0]==='Explain'?'Add a because/therefore statement showing cause and effect.':'Make sure your answer is complete with a clear term or detail.'}</p>`:''}
    </div>
    <div class="callout" style="margin-top:10px">
      <b>Sample answer:</b>
      <p>${d[3]}</p>
    </div>`:''}
  </div>`;
}

function termsPage(){
  const u=units.find(x=>x.id===selectedUnit);
  const r=unitReviews[selectedUnit];
  const total=flashcards.length;
  const got=flashcards.filter(c=>getFlashStatus(c)==="got").length;
  const need=flashcards.filter(c=>getFlashStatus(c)!=="got").length;
  return `<main>
  <div class="card" style="margin-bottom:16px">
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap">
      <div>
        <h2 style="margin-bottom:4px">📖 Key Terms + Adaptive Flashcards</h2>
        <p style="color:#475569">One efficient vocab hub: read the terms, then practice only what students still need.</p>
      </div>
      <div class="readiness-grid" style="min-width:330px;margin:0">
        <div class="readiness-tile"><b>${total}</b><span>CED-aligned cards</span></div>
        <div class="readiness-tile"><b>${got}</b><span>marked got it</span></div>
        <div class="readiness-tile"><b>${need}</b><span>still practicing</span></div>
      </div>
    </div>
    <div class="filter-row" style="margin-top:14px">
      <button class="filter-btn ${termView==='terms'?'active':''}" onclick="termView='terms';render()">📖 Study List</button>
      <button class="filter-btn ${termView==='flashcards'?'active':''}" onclick="termView='flashcards';render()">🃏 Adaptive Flashcards</button>
    </div>
  </div>
  <div class="grid3col">
    <aside>
      <div style="background:white;border:1px solid #dde3ed;border-radius:18px;padding:10px;position:sticky;top:10px">
        <p style="font-size:13px;font-weight:bold;color:#64748b;text-transform:uppercase;letter-spacing:.05em;padding:8px 10px 4px">Jump to unit</p>
        ${units.map(x=>`
        <button class="unit-btn ${x.id===selectedUnit?'active':''}" style="${x.id===selectedUnit?`background:${x.color};border-color:${x.color}`:''}" onclick="selectedUnit=${x.id}; if(termView==='flashcards'){flashUnit=String(${x.id});flashIndex=0;flashFlipped=false;} render()">
          <span class="num" style="${x.id===selectedUnit?`color:${x.color}`:''}">U${x.id}</span>
          <span>${x.name}</span>
        </button>`).join("")}
        <div style="margin-top:12px;border-top:1px solid #e2e8f0;padding-top:12px">
          <button class="unit-btn ${selectedUnit===0?'active':''}" onclick="selectedUnit=0; if(termView==='flashcards'){flashUnit='All';flashIndex=0;flashFlipped=false;} render()">
            <span class="num">★</span><span>Must-Know Terms</span>
          </button>
          <button class="unit-btn" onclick="termView='flashcards';flashUnit='All';flashMode='need';flashIndex=0;flashFlipped=false;render()">
            <span class="num">🃏</span><span>All Need-Practice Cards</span>
          </button>
        </div>
      </div>
    </aside>
    <section class="card">
      ${termView==='flashcards'?adaptiveFlashcardsHtml():(selectedUnit===0?topTermsHtml():unitHtml(u,r))}
    </section>
  </div>
  </main>`;
}

function topTermsHtml(){
  return `<h2>⭐ Top 15 Must-Know Terms</h2>
  <p style="color:#475569;margin-bottom:14px">These terms show up most often on the exam. Read each one, then cover the example and test yourself.</p>
  ${topTerms.map(t=>`
  <div class="term-row">
    <div class="term-name">${t[0]}</div>
    <div class="plain">${t[1]}</div>
    <div class="example">📌 Real-world example: ${t[2]}</div>
  </div>`).join("")}`;
}

function unitHtml(u,r){
  return `<span class="pill" style="background:${u.color}22;color:${u.color}">${u.weight} of exam</span>
  <h2 style="margin-top:8px">Unit ${u.id}: ${u.name}</h2>
  <div class="box-info" style="margin:12px 0"><b>In plain English:</b> ${u.plain}</div>
  <div class="callout" style="--accent:${u.color}"><b>The big idea:</b> <span>${r.big}</span></div>

  <div class="review-grid">
    <div class="review-box">
      <b>📋 What you must know</b>
      <ul>${r.know.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
    <div class="review-box">
      <b>🗺 Models & concepts to recognize</b>
      <ul>${r.models.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
    <div class="review-box">
      <b>⚠️ Common mistakes</b>
      <ul>${r.mistakes.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
    <div class="review-box">
      <b>✍️ FRQ moves for this unit</b>
      <ul>${r.frq.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
  </div>

  <div class="callout" style="--accent:#f59e0b">
    <b>💡 Save-a-point tip:</b> ${u.save}
  </div>

  <h3>Key vocabulary</h3>
  <div class="chips">${flashcards.filter(c=>c.unit===u.id).map(c=>`<span class="chip">${c.term}</span>`).join("")}</div>

  <div class="mini-practice">
    <b>Quick practice question:</b>
    <p style="margin:8px 0">${r.practice}</p>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <button class="btn-secondary btn-sm" onclick="selectedPrompt=${u.id-1};go('frq')">Practice in FRQ Coach</button>
      <button class="btn-secondary btn-sm" onclick="qFilter='Unit ${u.id}';qIndex=0;selectedChoice='';go('quiz')">Quiz Unit ${u.id}</button>
      <button class="btn-secondary btn-sm" onclick="termView='flashcards';flashUnit=String(${u.id});flashMode='need';flashIndex=0;flashFlipped=false;render()">Adaptive Flashcards</button>
    </div>
  </div>`;
}



function htmlEscape(str){return String(str||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));}
function flashKey(card){return `u${card.unit}-${card.term}`.toLowerCase().replace(/[^a-z0-9]+/g,"-");}
function getFlashStatus(card){return flashProgress[flashKey(card)]||"new";}
function setFlashStatus(status){const card=currentFlashCard();flashProgress[flashKey(card)]=status;(window.APStudyReliability?.storage||localStorage).setItem("aphgFlashProgress",JSON.stringify(flashProgress));flashIndex=(flashIndex+1)%Math.max(1,currentFlashDeck().length);flashFlipped=false;flashFrqAnswer='';flashFrqFeedback=null;render();}
function resetFlashProgress(){if(confirm("Reset all flashcard progress?")){flashProgress={};(window.APStudyReliability?.storage||localStorage).removeItem("aphgFlashProgress");flashIndex=0;flashFlipped=false;render();}}
function currentFlashDeck(){
  let cards=flashUnit==="All"?flashcards:flashcards.filter(c=>c.unit===Number(flashUnit));
  if(flashMode==="need") cards=cards.filter(c=>getFlashStatus(c)!=="got");
  if(flashMode==="new") cards=cards.filter(c=>getFlashStatus(c)==="new");
  if(flashMode==="got") cards=cards.filter(c=>getFlashStatus(c)==="got");
  return cards.length?cards:(flashUnit==="All"?flashcards:flashcards.filter(c=>c.unit===Number(flashUnit)));
}
function currentFlashCard(){const cards=currentFlashDeck();return cards[flashIndex%cards.length];}
function cardFrqPrompt(card){const action=card.term.includes("Model")||card.term.includes("Theory")||card.term.includes("Diffusion")?"Explain":"Describe";return `${action} how ${card.term} could appear in an AP Human Geography free-response question. Include one specific example and use because or therefore.`;}
function sampleFlashFrq(card){return `${card.term} is important in AP Human Geography because ${card.def.charAt(0).toLowerCase()+card.def.slice(1)} For example, ${card.ex.charAt(0).toLowerCase()+card.ex.slice(1)}`;}
function gradeFlashFrq(card){const a=(flashFrqAnswer||"").toLowerCase();const termHit=a.includes(card.term.toLowerCase().split(" ")[0]);const cause=/(because|therefore|this leads to|so that|as a result)/.test(a);const example=a.length>80||/(for example|such as|like)/.test(a);const score=[termHit,cause,example].filter(Boolean).length;flashFrqFeedback={score,termHit,cause,example};render();}
function flashFrqHtml(card){const f=flashFrqFeedback;return `<div class="frq-generator-box"><h3>✍️ Practice FRQ from this flashcard</h3><div class="box-yellow"><b>Prompt:</b> ${cardFrqPrompt(card)}</div><p><b>Sentence frame:</b> ${card.term} matters because ___ . For example, ___ . This leads to ___ .</p><textarea placeholder="Write a 2–4 sentence answer here..." oninput="flashFrqAnswer=this.value">${htmlEscape(flashFrqAnswer)}</textarea><div class="exam-toolbar"><button class="btn-primary" onclick="gradeFlashFrq(currentFlashCard())">Check this FRQ</button><button class="btn-secondary" onclick="flashFrqAnswer='';flashFrqFeedback=null;render()">Clear</button></div>${f?`<div class="${f.score>=3?'box-good':f.score>=2?'box-yellow':'box-warn'}"><b>Estimated score: ${f.score}/3</b><br>${f.termHit?'✅':'⬜'} Uses the key term clearly<br>${f.cause?'✅':'⬜'} Explains with because/therefore cause-and-effect<br>${f.example?'✅':'⬜'} Includes a specific example or enough detail<div style="margin-top:10px"><b>Rewrite suggestion:</b> ${sampleFlashFrq(card)}</div></div>`:''}</div>`;}
function adaptiveFlashcardsHtml(){
  if(selectedUnit && selectedUnit!==0 && flashUnit!==String(selectedUnit)) flashUnit=String(selectedUnit);
  const base=flashUnit==="All"?flashcards:flashcards.filter(c=>c.unit===Number(flashUnit));
  const cards=currentFlashDeck();
  flashIndex=flashIndex%cards.length;
  const card=cards[flashIndex];
  const unit=units.find(u=>u.id===card.unit);
  const got=base.filter(c=>getFlashStatus(c)==="got").length;
  const need=base.filter(c=>getFlashStatus(c)!=="got").length;
  const newCount=base.filter(c=>getFlashStatus(c)==="new").length;
  const status=getFlashStatus(card);
  return `<h2>🃏 Adaptive Flashcards</h2>
    <p style="color:#475569;margin-bottom:12px">Students mark each card <b>Got it</b> or <b>Need practice</b>. The default deck only shows cards they have not mastered yet.</p>
    <div class="filter-row">
      ${["All",...units.map(u=>String(u.id))].map(f=>{const label=f==="All"?"All Units":"Unit "+f;return `<button class="filter-btn ${String(flashUnit)===String(f)?'active':''}" onclick="flashUnit='${f}';selectedUnit=${f==='All'?0:f};flashIndex=0;flashFlipped=false;flashFrqAnswer='';flashFrqFeedback=null;render()">${label}</button>`;}).join("")}
    </div>
    <div class="filter-row">
      ${[["need","Need Practice"],["new","New"],["got","Got It"],["all","All Cards"]].map(m=>`<button class="filter-btn ${flashMode===m[0]?'active':''}" onclick="flashMode='${m[0]}';flashIndex=0;flashFlipped=false;render()">${m[1]}</button>`).join("")}
      <button class="filter-btn" onclick="resetFlashProgress()">Reset progress</button>
    </div>
    <div class="readiness-grid">
      <div class="readiness-tile"><b>${base.length}</b><span>cards in deck</span></div>
      <div class="readiness-tile"><b>${got}</b><span>got it</span></div>
      <div class="readiness-tile"><b>${need}</b><span>need/new</span></div>
    </div>
    <div class="flashcard-panel">
      <div class="flashcard-top">
        <span class="pill" style="background:${unit.color}22;color:${unit.color}">Unit ${card.unit}: ${unit.name}</span>
        <span class="flashcard-progress">${flashMode==='need'?'Adaptive deck':'Deck'} · Card ${(flashIndex%cards.length)+1} of ${cards.length} · ${status==='got'?'✅ Got it':status==='need'?'🟡 Need practice':'⬜ New'}</span>
      </div>
      <div class="flashcard" onclick="flashFlipped=!flashFlipped;render()">
        ${!flashFlipped?`<div class="label">Term</div><div class="front">${card.term}</div>`:`<div class="label">Definition</div><div class="back">${card.def}<div class="example">📌 Example: ${card.ex}</div></div>`}
      </div>
      <div class="flashcard-hint">Click the card to ${flashFlipped?'see the term again':'reveal the definition and example'}.</div>
      <div class="flashcard-controls">
        <button class="btn-secondary" onclick="flashIndex=(flashIndex-1+cards.length)%cards.length;flashFlipped=false;flashFrqAnswer='';flashFrqFeedback=null;render()">← Previous</button>
        <button class="btn-primary" onclick="flashFlipped=!flashFlipped;render()">Flip card</button>
        <button class="btn-secondary" onclick="flashIndex=(flashIndex+1)%cards.length;flashFlipped=false;flashFrqAnswer='';flashFrqFeedback=null;render()">Next →</button>
      </div>
      <div class="flashcard-controls">
        <button class="btn-success" onclick="setFlashStatus('got')">✅ Got it</button>
        <button class="btn-secondary" onclick="setFlashStatus('need')">🟡 Need practice</button>
      </div>
    </div>
    ${flashFrqHtml(card)}
    <div class="box-info"><b>Teacher tip:</b> Have students say the definition before flipping, then write one AP-style sentence using the term and <b>because</b>.</div>`;
}
function flashcardsPage(){termView='flashcards';return termsPage();}


function normalizeExamItem(item){
  if(Array.isArray(item)) return normalizeExamItem({...item,unit:Number(String(item[0]).replace(/\D/g,"")),prompt:item[1],choices:item[2],answer:item[3],explain:item[4]});
  const visual=item.visual||item.stimulus;
  return {unit:Number(item.unit),q:item.prompt||item.q,choices:[...item.choices],answer:item.answer,why:item.explain||item.why,topic:item.topic,skill:item.skill,difficulty:Number(item.difficulty)||2,quality:item.quality||'',id:item.id,setId:item.setId,stimulus:visual?{html:`<div class="sim-stimulus"><b>Stimulus${item.stimulusTitle?": "+item.stimulusTitle:""}</b><div class="diagram-wrap">${visual}</div></div>`}:null};
}
function validatedStimulusBank(){
  return [
    ...(window.APHG_IMAGE_MCQ_BANK||[]),
    ...(window.APHG_STIMULUS_SET_QUESTIONS||[]),
    ...(window.APHG_STIMULUS_SET_QUESTIONS_EXTRA||[]),
    ...(window.APHG_REAL_DATA_QUESTIONS||[])
  ].map(normalizeExamItem).filter(q=>q.q&&q.choices.length===4&&q.choices.includes(q.answer)&&q.stimulus);
}
function buildPracticeExam(examNum){
  const unified=(window.APHG_UNIFIED_AP_BANK||[]).map(normalizeExamItem);
  const legacy=quiz.map(normalizeExamItem).filter(q=>q.q&&q.choices.length===4&&q.choices.includes(q.answer)&&!q.stimulus&&!/^Which term best matches this definition|^.+ is called\.\.\.$/i.test(q.q));
  const foundational=[];
  for(let unit=1;unit<=7;unit++){
    const originals=seededShuffle(unified.filter(q=>q.unit===unit),`ced-simulator-${examNum}-unified-${unit}`).slice(0,3);
    const used=new Set(originals.map(q=>q.q.trim().toLowerCase()));
    const established=seededShuffle(legacy.filter(q=>q.unit===unit&&!used.has(q.q.trim().toLowerCase())),`ced-simulator-${examNum}-established-${unit}`).slice(0,3);
    if(originals.length<3||established.length<3)throw new Error(`AP simulator needs six validated non-stimulus questions for Unit ${unit}.`);
    foundational.push(...originals,...established);
  }
  const stimulusBank=validatedStimulusBank();
  const selectedStimuli=[];
  for(let unit=2;unit<=7;unit++){
    const unitItems=stimulusBank.filter(q=>q.unit===unit);
    if(unitItems.length<3) throw new Error(`AP simulator needs at least three validated stimulus questions for Unit ${unit}.`);
    const rotated=seededShuffle(unitItems,`ced-sim-${examNum}-unit-${unit}`);
    selectedStimuli.push(...rotated.slice(0,3));
  }
  const mcq=[...foundational,...selectedStimuli];
  const unique=[];const seen=new Set();
  seededShuffle(mcq,`ced-simulator-${examNum}`).forEach(q=>{const key=q.q.trim().toLowerCase();if(!seen.has(key)){seen.add(key);unique.push(q);}});
  if(unique.length!==60) throw new Error(`AP simulator expected 60 unique validated questions; received ${unique.length}.`);
  const frqSet=[prompts[(examNum-1)%prompts.length],prompts[(examNum+1)%prompts.length],prompts[(examNum+3)%prompts.length]];
  return {title:`Practice Exam ${examNum}`,mcq:unique,frq:frqSet};
}
function selectExam(n){activeExam=n-1;examAnswers={};examSubmitted=false;examFrqAnswers={};examFrqFeedback={};render();}
function setExamAnswer(i,choice){if(examSubmitted)return;examAnswers[i]=choice;render();}
function setExamFrq(i,val){examFrqAnswers[i]=val;}
function gradeOneFrq(prompt,answer){const text=(answer||"").toLowerCase();const parts=prompt.parts.map((part)=>{const sample=part[3].toLowerCase();const keywords=sample.split(/[^a-z]+/).filter(w=>w.length>5).slice(0,6);const hits=keywords.filter(k=>text.includes(k)).length;const labeled=text.includes(part[0].toLowerCase()+'.')||text.includes(part[0].toLowerCase()+')');const cause=part[1]==="Explain"?/(because|therefore|this leads to|as a result|so that)/.test(text):true;const earned=(hits>=1&&cause)||(labeled&&hits>=1);return {part:part[0],earned,fix:part[3],note:earned?"Likely point: includes relevant APHG content.":`Rewrite using: ${part[3]}`};});return {score:parts.filter(p=>p.earned).length,total:parts.length,parts};}
function examBuildWarning(){return `<main><section class="card"><h2>Practice exam unavailable</h2><div class="box-warn">We couldn’t assemble the exam right now. Your answers are safe. Reload to try again, or use Unit Review.</div></section></main>`;}
function submitExam(){try{const exam=buildPracticeExam(activeExam+1),feedback={};exam.frq.forEach((p,i)=>feedback[i]=gradeOneFrq(p,examFrqAnswers[i]||""));examFrqFeedback=feedback;examSubmitted=true;}catch(e){console.error('Practice exam submission failed',e);examSubmitted=false;}render();}
function resetExam(){examAnswers={};examSubmitted=false;examFrqAnswers={};examFrqFeedback={};render();}
function estimateApScore(mcqCorrect,frqEarned,frqPossible){const frqScaled=frqPossible?frqEarned/frqPossible*60:0;const composite=mcqCorrect+frqScaled;let ap=1;if(composite>=68)ap=5;else if(composite>=55)ap=4;else if(composite>=44)ap=3;else if(composite>=32)ap=2;return {composite:Math.round(composite),ap};}
function examResultsHtml(exam){const mcqCorrect=exam.mcq.filter((q,i)=>examAnswers[i]===q.answer).length;const frqEarned=Object.values(examFrqFeedback).reduce((sum,f)=>sum+(f?f.score:0),0);const frqPossible=Object.values(examFrqFeedback).reduce((sum,f)=>sum+(f?f.total:0),0)||21;const est=estimateApScore(mcqCorrect,frqEarned,frqPossible);const missedByUnit={};exam.mcq.forEach((q,i)=>{if(examAnswers[i]!==q.answer)missedByUnit[q.unit]=(missedByUnit[q.unit]||0)+1;});const weak=Object.entries(missedByUnit).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([u,n])=>`Unit ${u}: ${n} missed`).join(' · ')||'No major MCQ weak spot.';return `<section class="card"><h2>📊 Exam Results</h2><div class="exam-result-grid"><div class="exam-result-tile"><b>${mcqCorrect}/60</b><span>MCQ</span></div><div class="exam-result-tile"><b>${frqEarned}/${frqPossible}</b><span>FRQ estimate</span></div><div class="exam-result-tile"><b>${est.composite}/120</b><span>composite estimate</span></div><div class="exam-result-tile"><div class="score-estimate">${est.ap}</div><span>AP score estimate</span></div></div><div class="box-yellow"><b>Score estimate note:</b> This uses an AP score-calculator style method: MCQ raw score out of 60 plus FRQ scaled to 60, then rough AP-style cutoffs. Actual College Board cut scores change each year.</div><div class="box-info"><b>Weak spots:</b> ${weak}</div></section>`;}
function practiceExamsPage(){const exam=buildPracticeExam(activeExam+1);return `<main><section class="card"><h2>🧪 Full Practice Exams</h2><p>Each practice exam has 60 MCQs and 3 FRQs. Answers stay hidden until students submit.</p><div class="filter-row">${[1,2,3].map(n=>`<button class="filter-btn ${activeExam===n-1?'active':''}" onclick="selectExam(${n})">Practice Exam ${n}</button>`).join('')}</div><div class="exam-toolbar"><button class="btn-primary" onclick="submitExam()">Submit and grade exam</button><button class="btn-secondary" onclick="resetExam()">Reset this exam</button></div></section>${examSubmitted?examResultsHtml(exam):''}<section class="card"><h2>${exam.title}: Multiple Choice</h2><p>60 questions. Pick the best answer. Explanations appear after submitting.</p>${exam.mcq.map((q,i)=>`<div class="exam-question"><b>${i+1}. ${q.q}</b><div style="margin-top:8px">${q.choices.map(c=>`<button class="exam-choice ${examAnswers[i]===c?'selected':''} ${examSubmitted&&c===q.answer?'correct':''} ${examSubmitted&&examAnswers[i]===c&&c!==q.answer?'wrong':''}" onclick="setExamAnswer(${i},'${String(c).replace(/'/g,"\\'")}')">${c}</button>`).join('')}</div>${examSubmitted?`<div class="${examAnswers[i]===q.answer?'explain-good':'explain-bad'} explain-box"><b>${examAnswers[i]===q.answer?'Correct':'Correct answer: '+q.answer}</b><br>${q.why}</div>`:''}</div>`).join('')}</section><section class="card"><h2>${exam.title}: Free Response</h2><p>Write answers for all 3 FRQs. The grader checks for APHG vocabulary, task completion, and cause/effect language. It is a practice estimate, not an official AP Reader score.</p>${exam.frq.map((p,i)=>`<div class="exam-frq"><h3>FRQ ${i+1}: Unit ${p.unit} — ${p.title}</h3><div class="scenario-box"><b>Scenario</b><p>${p.scenario}</p></div><ol style="padding-left:22px">${p.parts.map(part=>`<li><b>${part[0]}. ${part[1]}:</b> ${part[2]}</li>`).join('')}</ol><textarea placeholder="Label your parts A through G..." oninput="setExamFrq(${i},this.value)">${htmlEscape(examFrqAnswers[i]||'')}</textarea>${examSubmitted&&examFrqFeedback[i]?`<div class="box-info" style="margin-top:10px"><b>Estimated FRQ score: ${examFrqFeedback[i].score}/${examFrqFeedback[i].total}</b>${examFrqFeedback[i].parts.map(r=>`<div class="part-result ${r.earned?'part-earned':'part-missing'}"><b>${r.earned?'✅':'⬜'} Part ${r.part}</b><br>${r.note}<div class="part-fix"><b>Strong rewrite/model:</b> ${r.fix}</div></div>`).join('')}</div>`:''}</div>`).join('')}</section></main>`;}

// Teacher-created SVG diagrams + simplified public-domain-source map practice
const modelBank=[
 {unit:2,name:"Demographic Transition Model",ced:"2.5",why:"Shows how birth rates, death rates, and population growth change as countries develop.",look:"Look for high/low birth and death rates across stages, especially rapid growth in Stage 2 and slowing growth in Stage 4/5.",frq:"Explain why a country in Stage 2 experiences rapid population growth.",sample:"A Stage 2 country grows rapidly because death rates fall due to better food, sanitation, and medicine while birth rates remain high.",svg:"dtm"},
 {unit:2,name:"Population Pyramid",ced:"2.3",why:"Shows age and sex structure, which helps predict growth, decline, dependency ratio, and service needs.",look:"Wide base = youthful/growing. More rectangular = stable. Narrow base/top-heavy = aging or shrinking.",frq:"Describe one economic challenge shown by an aging population pyramid.",sample:"An aging population creates pension and health-care pressure because fewer workers support more elderly dependents.",svg:"pyramid"},
 {unit:5,name:"Von Thünen Agricultural Model",ced:"5.8",why:"Explains agricultural land use based on distance to market and transportation costs.",look:"Perishable/heavy goods are closer to market; cheaper-to-transport goods can be farther away.",frq:"Explain why dairy farming is located close to the market in the model.",sample:"Dairy is close to market because it spoils quickly and is expensive to transport over long distances.",svg:"vonthunen"},
 {unit:6,name:"Concentric Zone Model",ced:"6.5",why:"Shows urban land use in rings around a central business district.",look:"CBD in center, then transition zone, working-class housing, better housing, and commuter zone outward.",frq:"Describe one land-use pattern shown by the concentric zone model.",sample:"The model shows land uses arranged in rings because distance from the CBD affects land value and housing type.",svg:"concentric"},
 {unit:6,name:"Sector Model",ced:"6.5",why:"Shows that cities can grow in wedges along transportation routes and environmental corridors.",look:"Instead of rings, land uses stretch outward in sectors from the CBD.",frq:"Explain why high-income housing may form a sector rather than a ring.",sample:"High-income housing may extend along desirable transportation or environmental corridors because wealthy residents can choose preferred locations.",svg:"sector"},
 {unit:6,name:"Multiple Nuclei Model",ced:"6.5",why:"Shows that modern cities often have several centers of activity, not just one CBD.",look:"Look for separate nodes: airport, university, industrial park, suburban downtown, and CBD.",frq:"Explain how multiple nuclei can affect commuting patterns.",sample:"Multiple nuclei can shorten or redirect commutes because jobs and services are spread across several activity centers instead of one downtown.",svg:"nuclei"},
 {unit:6,name:"Latin American City Model",ced:"6.5",why:"Shows a strong CBD, elite spine, zone of maturity, and peripheral informal settlements.",look:"The elite spine extends outward from the CBD; lower-income informal settlements are often on the edge.",frq:"Describe one pattern shown by the Latin American city model.",sample:"The elite spine shows wealth extending outward from the CBD, while informal settlements often form on the periphery due to rapid urbanization.",svg:"latin"},
 {unit:7,name:"Rostow's Stages of Growth",ced:"7.5",why:"Shows economic development as a sequence of stages from traditional society to mass consumption.",look:"It is optimistic and assumes countries can develop by moving through stages.",frq:"Compare Rostow's model with Wallerstein's world-systems theory.",sample:"Rostow argues countries can develop through stages, while Wallerstein argues unequal global trade keeps periphery countries dependent on core countries.",svg:"rostow"},
 {unit:7,name:"Wallerstein Core-Periphery",ced:"7.5",why:"Explains development through unequal relationships among core, semi-periphery, and periphery countries.",look:"Core controls high-value production; periphery often exports raw materials and low-wage labor.",frq:"Explain one way core countries benefit from periphery countries.",sample:"Core countries benefit because they can obtain cheap raw materials and labor from periphery countries, increasing profits and maintaining unequal development.",svg:"core"},
 {unit:7,name:"Weber Least-Cost Theory",ced:"7.2",why:"Explains where industries locate based on transportation, labor, and agglomeration costs.",look:"Factories may locate near raw materials, markets, cheap labor, or other firms to reduce costs.",frq:"Explain why a factory might locate near a break-of-bulk point.",sample:"A factory may locate near a break-of-bulk point because transferring goods between transportation modes can reduce shipping costs.",svg:"weber"}
];

const REAL_MAP_IMAGES={
  blackMarble:'data/black-marble-eeb7b1668b05.jpg',
  censusPopulation:'data/census-population-c2f8ae3cdf07.png'
};

// Retry only the failed map so a student keeps any work in progress.
document.addEventListener('error', event=>{
  const image=event.target;
  if(!image.matches?.('img.real-map-img') || !image.isConnected || image.dataset.retryShown)return;
  image.dataset.retryShown='1';
  const retry=document.createElement('button');
  retry.type='button';
  retry.className='btn-secondary';
  retry.textContent='Map unavailable. Retry loading '+image.alt;
  retry.onclick=()=>{
    delete image.dataset.retryShown;
    retry.remove();
    const url=new URL(image.src);
    url.searchParams.set("retry",Date.now());
    image.src=url.href;
  };
  image.after(retry);
},true);

const scalePractice=[
 {title:"Actual GIS Map: NASA Black Marble Night Lights",scale:"Global GIS",source:"Source: NASA Scientific Visualization Studio / NASA Earth Observatory, Black Marble 2016. Credit: NASA Goddard Space Flight Center. Embedded locally so it loads on Netlify and student devices.",sourceUrl:"https://svs.gsfc.nasa.gov/30876/",question:"A. Identify one world region with a major concentration of lights. B. Describe one global-scale pattern shown on the map. C. Explain what this global scale hides about people or development.",answer:"At the global scale, the map shows clusters of light in North America, Europe, East Asia, and coastal areas. This suggests patterns of urbanization, infrastructure, and development. The global scale hides local inequalities because neighborhoods with very different incomes or services may be averaged together.",img:"blackMarble",layers:["Satellite night lights","Urbanization","Economic activity"]},
 {title:"Actual Census Dot Map: 2020 U.S. Population Distribution",scale:"National GIS",source:"Source: U.S. Census Bureau, 2020 Population Distribution in the United States and Puerto Rico. On this page-size map, one dot represents 7,500 people. Embedded locally from the Census PDF so it loads reliably.",sourceUrl:"https://www.census.gov/library/visualizations/2021/geo/population-distribution-2020.html",question:"A. Identify one U.S. region with a high population concentration. B. Describe one national-scale population pattern. C. Explain what a national dot-density map reveals better than a global map.",answer:"At the national scale, the map shows population clusters along the Northeast corridor, California, Texas, Florida, and major metropolitan areas. It reveals internal U.S. settlement patterns better than a global map, but it still hides neighborhood-level differences within cities.",img:"censusPopulation",layers:["Dot density","Population distribution","Metropolitan clusters"]},
 {title:"Scale Comparison: Global Night Lights vs. National Population Dots",scale:"Compare Scales",source:"Sources: NASA Black Marble 2016 and U.S. Census Bureau 2020 population distribution map. Both are government/public map sources included with attribution.",sourceUrl:"https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/",question:"Compare the two maps. How does changing from a global satellite map to a national Census dot map change what a geographer can conclude?",answer:"Changing scale changes interpretation because the global satellite map shows broad worldwide patterns of urbanization and electrification, while the national Census dot map shows internal population clusters within the United States. The national scale reveals regional settlement patterns that the global map hides.",img:"compareReal",layers:["Global satellite data","National Census data","Scale of analysis"]},
 {title:"GIS Skill Practice: Choosing the Right Map",scale:"GIS Decision",source:"Sources referenced: NASA Black Marble maps and U.S. Census Bureau Census data/maps. This task uses the real maps above to practice choosing scale and layer type.",sourceUrl:"https://www.census.gov/data/data-tools.html",question:"A. Identify which map would be better for studying global urbanization. B. Identify which map would be better for studying U.S. settlement patterns. C. Explain why GIS users choose different layers for different questions.",answer:"NASA night lights would be better for global urbanization because it shows worldwide human activity and electrification. The Census dot map would be better for U.S. settlement patterns because it shows population distribution inside the country. GIS users choose layers based on the question because each data layer reveals some patterns and hides others.",img:"compareReal",layers:["Layer selection","Scale","Research question"]}
];

function diagramSvg(kind){
 const title=(t)=>`<text x="310" y="28" text-anchor="middle" font-size="18" font-weight="900" fill="#0f172a">${t}</text>`;
 if(kind==="dtm")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/><line x1="55" y1="300" x2="580" y2="300" stroke="#334155" stroke-width="2"/><line x1="55" y1="40" x2="55" y2="300" stroke="#334155" stroke-width="2"/><polyline points="70,75 165,80 255,130 350,205 455,245 560,258" fill="none" stroke="#0f172a" stroke-width="5"/><polyline points="70,90 165,170 255,230 350,242 455,245 560,250" fill="none" stroke="#64748b" stroke-width="5" stroke-dasharray="8 6"/><path d="M170 260 C210 215,270 220,330 260" fill="none" stroke="#dc2626" stroke-width="4"/><text x="180" y="55" font-size="13">Birth rate</text><text x="185" y="190" font-size="13" fill="#64748b">Death rate</text><text x="265" y="210" font-size="13" fill="#dc2626">Natural increase</text>${[1,2,3,4,5].map((n,i)=>`<text x="${110+i*105}" y="325" text-anchor="middle" font-size="12">Stage ${n}</text>`).join("")}${title("Demographic Transition Model")}</svg>`;
 if(kind==="pyramid")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Population Pyramid Patterns")}<line x1="310" y1="65" x2="310" y2="315" stroke="#334155"/><text x="215" y="55" text-anchor="middle" font-weight="700">Male</text><text x="405" y="55" text-anchor="middle" font-weight="700">Female</text>${[0,1,2,3,4,5,6].map((i)=>`<rect x="${310-(120-i*14)}" y="${285-i*32}" width="${120-i*14}" height="18" fill="#e2e8f0" stroke="#94a3b8"/><rect x="310" y="${285-i*32}" width="${120-i*14}" height="18" fill="#e2e8f0" stroke="#94a3b8"/>`).join("")}<text x="165" y="325" text-anchor="middle" font-size="12">Wide base = youthful/growing</text><text x="450" y="325" text-anchor="middle" font-size="12">Narrow base = aging/shrinking</text></svg>`;
 if(kind==="vonthunen")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Von Thünen Model")}<circle cx="310" cy="185" r="135" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><circle cx="310" cy="185" r="105" fill="#dcfce7" stroke="#166534" stroke-width="2"/><circle cx="310" cy="185" r="75" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/><circle cx="310" cy="185" r="42" fill="#fee2e2" stroke="#991b1b" stroke-width="2"/><circle cx="310" cy="185" r="18" fill="#0f172a"/><text x="310" y="190" text-anchor="middle" fill="white" font-size="11">Market</text><text x="310" y="142" text-anchor="middle" font-size="12">Dairy / Market Gardening</text><text x="310" y="112" text-anchor="middle" font-size="12">Forest</text><text x="310" y="82" text-anchor="middle" font-size="12">Grains</text><text x="310" y="54" text-anchor="middle" font-size="12">Ranching</text></svg>`;
 if(kind==="concentric")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Concentric Zone Model")}<circle cx="310" cy="190" r="132" fill="#f1f5f9" stroke="#475569"/><circle cx="310" cy="190" r="105" fill="#e0f2fe" stroke="#0369a1"/><circle cx="310" cy="190" r="78" fill="#dcfce7" stroke="#15803d"/><circle cx="310" cy="190" r="52" fill="#fef3c7" stroke="#b45309"/><circle cx="310" cy="190" r="25" fill="#0f172a"/><text x="310" y="194" text-anchor="middle" fill="white" font-size="12">CBD</text><text x="310" y="145" text-anchor="middle" font-size="12">Transition</text><text x="310" y="112" text-anchor="middle" font-size="12">Working Class</text><text x="310" y="82" text-anchor="middle" font-size="12">Better Housing</text><text x="310" y="55" text-anchor="middle" font-size="12">Commuter Zone</text></svg>`;
 if(kind==="sector")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Sector Model")}<circle cx="310" cy="185" r="140" fill="#f8fafc" stroke="#cbd5e1"/><path d="M310 185 L500 70 A140 140 0 0 1 515 200 Z" fill="#dbeafe"/><path d="M310 185 L120 80 A140 140 0 0 0 130 225 Z" fill="#fee2e2"/><path d="M310 185 L300 325 A140 140 0 0 0 430 285 Z" fill="#dcfce7"/><circle cx="310" cy="185" r="28" fill="#0f172a"/><line x1="90" y1="185" x2="540" y2="185" stroke="#64748b" stroke-width="4" stroke-dasharray="8 6"/><text x="310" y="190" text-anchor="middle" fill="white" font-size="12">CBD</text><text x="450" y="95" text-anchor="middle" font-size="12">High-income sector</text><text x="155" y="115" text-anchor="middle" font-size="12">Industry</text><text x="395" y="310" text-anchor="middle" font-size="12">Residential</text></svg>`;
 if(kind==="nuclei")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Multiple Nuclei Model")}<rect x="70" y="70" width="480" height="240" rx="28" fill="#f8fafc" stroke="#cbd5e1"/><circle cx="215" cy="160" r="32" fill="#0f172a"/><circle cx="390" cy="110" r="30" fill="#dbeafe" stroke="#1d4ed8"/><circle cx="440" cy="235" r="34" fill="#dcfce7" stroke="#15803d"/><circle cx="165" cy="250" r="30" fill="#fee2e2" stroke="#dc2626"/><circle cx="305" cy="255" r="26" fill="#fef3c7" stroke="#b45309"/><text x="215" y="164" text-anchor="middle" fill="white" font-size="12">CBD</text><text x="390" y="115" text-anchor="middle" font-size="12">Airport</text><text x="440" y="240" text-anchor="middle" font-size="12">Suburban node</text><text x="165" y="255" text-anchor="middle" font-size="12">Industry</text><text x="305" y="260" text-anchor="middle" font-size="12">University</text></svg>`;
 if(kind==="latin")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Latin American City Model")}<circle cx="300" cy="180" r="130" fill="#fef3c7" stroke="#92400e"/><circle cx="300" cy="180" r="82" fill="#dcfce7" stroke="#166534"/><path d="M300 180 C365 145,435 105,525 70 L535 115 C450 145,390 180,330 230 Z" fill="#dbeafe" stroke="#1d4ed8"/><circle cx="300" cy="180" r="30" fill="#0f172a"/><path d="M115 280 C180 330,440 335,520 275" fill="none" stroke="#dc2626" stroke-width="18" stroke-linecap="round" opacity=".55"/><text x="300" y="185" text-anchor="middle" fill="white" font-size="12">CBD</text><text x="440" y="112" text-anchor="middle" font-size="12">Elite spine</text><text x="300" y="112" text-anchor="middle" font-size="12">Zone of maturity</text><text x="320" y="318" text-anchor="middle" font-size="12">Peripheral informal settlements</text></svg>`;
 if(kind==="rostow")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Rostow's Stages of Growth")}${["Traditional","Preconditions","Takeoff","Drive to maturity","Mass consumption"].map((t,i)=>`<rect x="${50+i*108}" y="${245-i*38}" width="98" height="${55+i*38}" rx="10" fill="#e0e7ff" stroke="#3730a3"/><text x="${99+i*108}" y="${275-i*38}" text-anchor="middle" font-size="12" font-weight="700">${t}</text>`).join("")}<path d="M70 305 C170 290,260 250,360 180,520 70" fill="none" stroke="#0f172a" stroke-width="4"/></svg>`;
 if(kind==="core")return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Wallerstein World-Systems")}<circle cx="310" cy="185" r="65" fill="#0f172a"/><circle cx="170" cy="185" r="52" fill="#fef3c7" stroke="#b45309"/><circle cx="450" cy="185" r="52" fill="#fee2e2" stroke="#dc2626"/><path d="M220 185 L245 185" stroke="#334155" stroke-width="3"/><path d="M375 185 L400 185" stroke="#334155" stroke-width="3"/><text x="310" y="190" text-anchor="middle" fill="white" font-size="14" font-weight="900">CORE</text><text x="170" y="190" text-anchor="middle" font-size="12">Semi-periphery</text><text x="450" y="190" text-anchor="middle" font-size="12">Periphery</text><text x="310" y="285" text-anchor="middle" font-size="12">Unequal exchange: raw materials/labor → manufactured goods/profit</text></svg>`;
 return `<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/>${title("Weber Least-Cost Theory")}<polygon points="150,255 310,80 470,255" fill="#f8fafc" stroke="#334155" stroke-width="3"/><circle cx="150" cy="255" r="30" fill="#fee2e2" stroke="#dc2626"/><circle cx="310" cy="80" r="30" fill="#dbeafe" stroke="#2563eb"/><circle cx="470" cy="255" r="30" fill="#dcfce7" stroke="#16a34a"/><circle cx="310" cy="205" r="34" fill="#0f172a"/><text x="310" y="210" text-anchor="middle" fill="white" font-size="12">Factory</text><text x="150" y="310" text-anchor="middle" font-size="12">Raw materials</text><text x="310" y="55" text-anchor="middle" font-size="12">Market</text><text x="470" y="310" text-anchor="middle" font-size="12">Labor</text><text x="310" y="335" text-anchor="middle" font-size="12">Best location balances transportation + labor + agglomeration costs</text></svg>`;
}

function scaleSvg(kind){
 const legend=(items)=>`<div class="gis-legend">${items.map(i=>`<span class="legend-chip"><span class="legend-swatch" style="background:${i[1]}"></span>${i[0]}</span>`).join("")}</div>`;
 if(kind==="globalChoro")return `${legend([["High urbanization","#1e3a8a"],["Medium","#60a5fa"],["Lower","#dbeafe"]])}<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#eff6ff"/><text x="310" y="28" text-anchor="middle" font-size="18" font-weight="900">Illustrative GIS Choropleth: Urbanization</text><ellipse cx="150" cy="150" rx="78" ry="42" fill="#60a5fa" stroke="#334155"/><ellipse cx="300" cy="130" rx="105" ry="46" fill="#1e3a8a" stroke="#334155"/><ellipse cx="465" cy="168" rx="88" ry="42" fill="#60a5fa" stroke="#334155"/><ellipse cx="350" cy="235" rx="72" ry="38" fill="#dbeafe" stroke="#334155"/><circle cx="150" cy="150" r="7" fill="#dc2626"/><circle cx="300" cy="130" r="7" fill="#dc2626"/><circle cx="465" cy="168" r="7" fill="#dc2626"/><text x="310" y="308" text-anchor="middle" font-size="13">Choropleth maps are good for broad patterns, but they hide variation inside each region.</text></svg><div class="map-layer-note"><b>GIS idea:</b> Schematic regions and illustrative urbanization categories; not actual country boundaries or observed data. This diagram layers regions + an urbanization attribute. The darker shade suggests higher urbanization.</div>`;
 if(kind==="nationalDots")return `${legend([["Population cluster","#dc2626"],["Migration flow","#0f172a"],["Lower density","#bfdbfe"]])}<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#eff6ff"/><text x="310" y="28" text-anchor="middle" font-size="18" font-weight="900">National GIS Dot-Density: Population + Migration</text><path d="M95 195 L155 120 L270 102 L365 128 L482 112 L535 178 L492 250 L360 270 L245 238 L135 246 Z" fill="#f8fafc" stroke="#334155" stroke-width="3"/><g fill="#dc2626">${[["150","170"],["160","182"],["172","160"],["410","155"],["430","168"],["445","152"],["460","185"],["485","210"],["330","145"],["345","154"],["255","220"],["265","232"],["390","205"],["405","220"],["505","195"]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5"/>`).join("")}</g><g stroke="#0f172a" stroke-width="3" fill="none" marker-end="url(#arrow)"><defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#0f172a"/></marker></defs><path d="M250 210 C310 190 370 190 430 170"/><path d="M315 240 C370 225 430 218 490 205"/></g><text x="310" y="315" text-anchor="middle" font-size="13">Dots show clusters; arrows show flow. This is stronger than global scale for inside-country patterns.</text></svg><div class="map-layer-note"><b>GIS idea:</b> Illustrative region, dots, and flows; not observed population data. This combines three layers: region outline, population dots, and migration-flow arrows.</div>`;
 if(kind==="localFood")return `${legend([["Low income / low access","#fee2e2"],["Transition/gentrifying","#fef3c7"],["Higher income","#dcfce7"],["Grocery store","#16a34a"],["Transit stop","#2563eb"]])}<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/><text x="310" y="28" text-anchor="middle" font-size="18" font-weight="900">Local GIS: Food Access + Transit</text><g stroke="#cbd5e1" stroke-width="2">${[90,150,210,270,330,390,450,510].map(x=>`<line x1="${x}" y1="55" x2="${x}" y2="292"/>`).join("")}${[80,130,180,230,280].map(y=>`<line x1="70" y1="${y}" x2="550" y2="${y}"/>`).join("")}</g><rect x="90" y="80" width="140" height="95" fill="#fee2e2" stroke="#dc2626"/><rect x="245" y="80" width="130" height="95" fill="#fef3c7" stroke="#b45309"/><rect x="390" y="80" width="130" height="95" fill="#dcfce7" stroke="#16a34a"/><rect x="110" y="195" width="150" height="70" fill="#fee2e2" stroke="#dc2626"/><rect x="285" y="195" width="210" height="70" fill="#dbeafe" stroke="#2563eb"/><circle cx="440" cy="115" r="10" fill="#16a34a"/><circle cx="480" cy="215" r="10" fill="#16a34a"/><circle cx="320" cy="225" r="8" fill="#2563eb"/><circle cx="375" cy="225" r="8" fill="#2563eb"/><circle cx="430" cy="225" r="8" fill="#2563eb"/><text x="160" y="130" text-anchor="middle" font-size="12">Low grocery access</text><text x="310" y="130" text-anchor="middle" font-size="12">Gentrifying</text><text x="455" y="130" text-anchor="middle" font-size="12">More services</text><text x="185" y="235" text-anchor="middle" font-size="12">Food desert</text><text x="390" y="235" text-anchor="middle" font-size="12">Transit corridor</text></svg><div class="map-layer-note"><b>GIS idea:</b> Illustrative neighborhoods and services. Local scale lets students overlay income, stores, and transit to explain food deserts or unequal access.</div>`;
 return `${legend([["Global broad pattern","#60a5fa"],["National cluster","#dc2626"],["Local inequality","#fee2e2"]])}<svg viewBox="0 0 620 360"><rect width="620" height="360" rx="18" fill="#fff"/><text x="310" y="28" text-anchor="middle" font-size="18" font-weight="900">Same Issue: Food Access at Three Scales</text><rect x="45" y="70" width="150" height="210" rx="14" fill="#eff6ff" stroke="#94a3b8"/><rect x="235" y="70" width="150" height="210" rx="14" fill="#f8fafc" stroke="#94a3b8"/><rect x="425" y="70" width="150" height="210" rx="14" fill="#fff7ed" stroke="#94a3b8"/><text x="120" y="98" text-anchor="middle" font-size="14" font-weight="900">Global</text><text x="310" y="98" text-anchor="middle" font-size="14" font-weight="900">National</text><text x="500" y="98" text-anchor="middle" font-size="14" font-weight="900">Local</text><ellipse cx="120" cy="170" rx="55" ry="35" fill="#60a5fa"/><path d="M265 200 L305 130 L360 190 Z" fill="#f8fafc" stroke="#334155"/><g fill="#dc2626"><circle cx="287" cy="172" r="5"/><circle cx="313" cy="155" r="5"/><circle cx="340" cy="182" r="5"/></g><rect x="455" y="130" width="80" height="45" fill="#fee2e2" stroke="#dc2626"/><rect x="455" y="195" width="80" height="45" fill="#dcfce7" stroke="#16a34a"/><text x="120" y="245" text-anchor="middle" font-size="11">world regions</text><text x="310" y="245" text-anchor="middle" font-size="11">clusters/flows</text><text x="500" y="245" text-anchor="middle" font-size="11">neighborhood gaps</text></svg><div class="map-layer-note"><b>AP move:</b> A strong answer explains what each scale reveals and what each scale hides.</div>`;
}


function modelsMapsPage(){
 const m=modelBank[selectedModel]||modelBank[0];
 const sp=scalePractice[selectedScale]||scalePractice[0];
 return `<main><section class="card"><h2>🗺️ Models & Maps Preview</h2><p>This preview uses teacher-created SVG diagrams plus GIS-style map practice. No textbook images are embedded.</p><div class="model-map-toolbar"><button class="filter-btn ${modelMapView==="models"?"active":""}" onclick="modelMapView='models';render()">Models</button><button class="filter-btn ${modelMapView==="maps"?"active":""}" onclick="modelMapView='maps';render()">GIS + Scale Maps</button></div><div class="source-note"><b>Map source note:</b> These are simplified classroom GIS diagrams inspired by public-domain/open geographic data conventions such as Natural Earth and U.S. Census TIGER/Line. They are not copied textbook maps.</div></section>${modelMapView==="models"?modelsPanel(m):mapsPanel(sp)}</main>`;
}
function modelsPanel(m){const ex=modelExamples[m.name]||{};return `<section class="card"><h2>📊 APHG Model Bank</h2><div class="model-card-grid"><div class="model-list">${modelBank.map((x,i)=>`<button class="${i===selectedModel?"active":""}" onclick="selectedModel=${i};modelAnswer='';modelFeedback=null;render()"><b>Unit ${x.unit}</b><br>${x.name}<br><small>CED Topic ${x.ced}</small></button>`).join("")}</div><div><span class="pill" style="background:#e0e7ff;color:#3730a3">Unit ${m.unit} • Topic ${m.ced}</span><h2>${m.name}</h2><div class="diagram-wrap">${diagramSvg(m.svg)}</div><div class="model-notes"><div class="box-info"><b>What this model shows</b><p>${m.why}</p></div><div class="box-yellow"><b>What students should look for</b><p>${m.look}</p></div></div><div class="model-example-grid"><div class="box-good"><b>Real-world example</b><p>${ex.example||'Use a specific country, city, or region that fits the model.'}</p></div><div class="box-info"><b>Why it fits</b><p>${ex.why||'Connect the model pattern to evidence from the place.'}</p></div><div class="box-warn"><b>Limitation</b><p>${ex.limit||'No model perfectly explains every real place.'}</p></div><div class="box-yellow"><b>AP move</b><p>Name the model, describe the pattern, apply a place, then explain a limitation.</p></div></div><div class="map-question"><b>Image-based FRQ practice:</b><p>${m.frq}</p></div><textarea class="answer-textarea" style="min-height:110px" placeholder="Write a short FRQ answer. Use because/therefore for explain prompts." oninput="modelAnswer=this.value">${htmlEscape(modelAnswer)}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn-primary" onclick="gradeModelAnswer()">Check my answer</button><button class="btn-secondary" onclick="modelAnswer='';modelFeedback=null;render()">Reset</button><button class="btn-secondary" onclick="masteryView='mixed';active='mastery';render()">Practice mixed FRQ</button></div>${modelFeedback?`<div class="${modelFeedback.ok?"box-good":"box-warn"}" style="margin-top:12px"><b>${modelFeedback.ok?"Likely earns the point":"Needs a rewrite"}</b><p>${modelFeedback.note}</p><p><b>Model answer:</b> ${m.sample}</p></div>`:""}</div></div></section>`}
function realMapHtml(sp){
  if(sp.img==='blackMarble') return `<img class="real-map-img" src="${REAL_MAP_IMAGES.blackMarble}" alt="NASA Black Marble 2016 global night lights map">`;
  if(sp.img==='censusPopulation') return `<img class="real-map-img" src="${REAL_MAP_IMAGES.censusPopulation}" alt="U.S. Census Bureau 2020 population distribution dot map">`;
  if(sp.img==='compareReal') return `<div class="real-map-compare"><img class="real-map-img" src="${REAL_MAP_IMAGES.blackMarble}" alt="NASA Black Marble 2016 global night lights map"><img class="real-map-img" src="${REAL_MAP_IMAGES.censusPopulation}" alt="U.S. Census Bureau 2020 population distribution dot map"></div>`;
  return `<div class="diagram-wrap">${scaleSvg(sp.svg)}</div>`;
}
function mapsPanel(sp){return `<section class="card"><h2>🌍 Real GIS + Scale of Analysis Practice</h2><p>These map stimuli now use actual government/public map sources embedded directly in the app, so they should load even if school devices block external image calls.</p><div class="filter-row">${scalePractice.map((x,i)=>`<button class="filter-btn ${selectedScale===i?"active":""}" onclick="selectedScale=${i};scaleAnswer='';scaleFeedback=null;render()">${x.scale}</button>`).join("")}</div><div class="scale-map-grid"><div class="map-practice-card"><h3>${sp.title}</h3><div class="real-map-wrap">${realMapHtml(sp)}</div><p class="source-note">${sp.source} ${sp.sourceUrl?`<br><a href="${sp.sourceUrl}" target="_blank" rel="noopener">Open source page</a>`:""}</p><div class="map-layer-note"><b>Layers to notice:</b> ${sp.layers.join(" + ")}</div></div><div class="map-practice-card"><h3>AP-style prompt</h3><div class="map-question"><b>${sp.question}</b></div><div class="box-yellow" style="margin:10px 0"><b>Answer recipe</b><p>1. Name the scale. 2. Describe a visible pattern from the map. 3. Explain what this scale hides or reveals compared with another scale.</p></div><textarea class="answer-textarea" style="min-height:150px" placeholder="At the ___ scale, I can see ____. This scale hides/reveals ____ because ____." oninput="scaleAnswer=this.value">${htmlEscape(scaleAnswer)}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn-primary" onclick="gradeScaleAnswer()">Check my answer</button><button class="btn-secondary" onclick="scaleAnswer='';scaleFeedback=null;render()">Reset</button></div>${scaleFeedback?`<div class="${scaleFeedback.ok?"box-good":"box-warn"}" style="margin-top:12px"><b>${scaleFeedback.ok?"Strong AP scale answer":"Needs a more AP-style rewrite"}</b><p>${scaleFeedback.note}</p><p><b>Model answer:</b> ${sp.answer}</p><p><b>Rewrite move:</b> ${scaleFeedback.rewrite}</p></div>`:""}</div></div><section class="card" style="margin-top:18px"><h2>Teacher note</h2><p>This section is built to teach the APHG skill students miss: maps are not just pictures. They are data layers, and the pattern changes depending on scale.</p><div class="callout"><b>Best sentence frame</b><p>Changing the scale of analysis changes the interpretation because broad-scale maps show ____, while local/national-scale maps reveal ____.</p></div></section></section>`}
function gradeModelAnswer(){const txt=(modelAnswer||"").toLowerCase();const ok=txt.length>60&&(txt.includes("because")||txt.includes("therefore")||txt.includes("this leads"))&&txt.match(/model|pattern|stage|market|city|core|periphery|population|cost|distance|urban|birth|death|housing|factory/);modelFeedback={ok:!!ok,note:ok?"You used model language and cause/effect. This is the kind of answer that can earn an FRQ point.":"Add a specific model term and explain cause/effect with because/therefore. Avoid just naming the model."};render();}
function gradeScaleAnswer(){const txt=(scaleAnswer||"").toLowerCase();const hasScale=txt.includes("scale")||txt.includes("global")||txt.includes("local")||txt.includes("regional")||txt.includes("national");const hasPattern=txt.includes("pattern")||txt.includes("cluster")||txt.includes("distribution")||txt.includes("choropleth")||txt.includes("dot")||txt.includes("flow")||txt.includes("access");const hasCompare=txt.includes("hide")||txt.includes("reveal")||txt.includes("visible")||txt.includes("invisible")||txt.includes("compared")||txt.includes("average");const ok=txt.length>70&&hasScale&&hasPattern&&hasCompare;scaleFeedback={ok:!!ok,note:ok?"You named the scale, identified a map pattern, and explained what the scale reveals or hides. That is the APHG skill.":"Add three parts: the scale, a specific pattern from the map, and what that scale hides/reveals compared with another scale.",rewrite:"Use: At the ___ scale, the map shows ____. However, this scale hides/reveals ____ because ____."};render();}

function planPage(){
  const plan=[
    {label:"Start of a unit",focus:"Build the foundation",tasks:"Read the assigned course text, then use Key Terms for the unit. Mark flashcards honestly: Got it only when you can explain the term without looking."},
    {label:"During the unit",focus:"Practice retrieval",tasks:"Complete 8–12 unit MCQs. Read every explanation. For a missed question, say why your choice was wrong and use the correct concept in a because sentence."},
    {label:"After core content",focus:"Apply the geography",tasks:"Use Models & Maps. Identify the model or scale, describe the visible pattern, then explain a geographic relationship using specific evidence."},
    {label:"Before the unit assessment",focus:"FRQ point practice",tasks:"Complete one scaffolded FRQ and one shorter drill. Label every part and match the task verb. Rewrite any response that does not earn the local rubric check."},
    {label:"Every 2–3 weeks",focus:"Spiral old content",tasks:"Take an adaptive mixed quiz. Revisit the two lowest-mastery units and practice their Need Practice flashcards."},
    {label:"After winter break",focus:"Mixed AP practice",tasks:"Begin combining current content with earlier units. Add stimulus questions, population/model/map drills, and one mixed FRQ each week."},
    {label:"6–8 weeks before the AP exam",focus:"Timed sections",tasks:"Use the AP Simulator under realistic timing. Build an error log by unit and skill, then target the patterns you miss most often."},
    {label:"Final week",focus:"Polish, don't cram",tasks:"Review Need Practice vocabulary, models, scale-of-analysis moves, and FRQ task verbs. Do short mixed sets and prioritize sleep and exam-day readiness."}
  ];
  return `<main>
    ${personalizedCoachHtml()}
    <section class="card" style="margin-bottom:18px">
      <h2>📅 2026–27 Study Plan</h2>
      <p>This is a year-long AP Human Geography routine. Use it alongside your class so review stays cumulative instead of turning into a last-minute cram.</p>
      <div class="box-info" style="margin:12px 0"><b>2027 AP exam date:</b> College Board has not published the official AP Human Geography date yet. The site will be updated when it is announced.</div>
    </section>
    <section class="card">
      ${plan.map(d=>`<div class="plan-day"><b>${d.label}</b><div class="focus">Focus: ${d.focus}</div><p>${d.tasks}</p></div>`).join("")}
    </section>
  </main>`;
}

function chooseAnswer(c){
  if(selectedChoice)return;
  selectedChoice=c;
  const qs=getQuizSet();
  const q=qs[qIndex%qs.length];
  stats.total++;
  const unitLabel=q[0];
  if(!unitStats[unitLabel]) unitStats[unitLabel]={attempted:0,correct:0};
  unitStats[unitLabel].attempted++;
  if(c===q[3]){ stats.correct++; unitStats[unitLabel].correct++; }
  else{missedUnits[unitLabel]=(missedUnits[unitLabel]||0)+1;lastMissed=q;}
  (window.APStudyReliability?.storage||localStorage).setItem("aphgUnitStats",JSON.stringify(unitStats));
  render();
}

function nextQ(){qIndex++;selectedChoice='';render();}

function logReason(reason){
  const box=document.getElementById("reflectionArea");
  if(box) box.innerHTML=`<div class="box-good">Logged: "${reason}." Now read the explanation above and try writing the correct answer in your own words.</div>`;
}

function startTimer(){
  timedMode=true;timerSeconds=300;
  if(timerInterval)clearInterval(timerInterval);
  timerInterval=setInterval(()=>{
    timerSeconds--;
    if(timerSeconds<=0){clearInterval(timerInterval);timerSeconds=0;}
    const t=document.getElementById("timerBox");
    if(t)t.innerHTML=timerText();
  },1000);
  render();
}
function stopTimer(){timedMode=false;if(timerInterval)clearInterval(timerInterval);render();}
function timerText(){const m=Math.floor(timerSeconds/60),s=String(timerSeconds%60).padStart(2,"0");return `⏱ ${m}:${s}`;}


function simResetAll(){simPhase="intro";simMcqAnswers={};simFrqAnswers={};simFrqFeedback={};simSubmitted=false;simRemaining=0;if(simTimer)clearInterval(simTimer);render();}
function simSelectExam(n){simExam=n;simResetAll();}
function simStart(section){if(simTimer)clearInterval(simTimer);simPhase=section;simRemaining=section==="mcq"?3600:4500;simTimer=setInterval(()=>{simRemaining--;if(simRemaining<=0){clearInterval(simTimer);simRemaining=0;render();}else{const el=document.getElementById("simCountdown");if(el)el.textContent=simTimerText();}},1000);render();}
function simPause(){if(simTimer)clearInterval(simTimer);simTimer=null;render();}
function simTimerText(){const m=Math.floor(simRemaining/60),s=String(simRemaining%60).padStart(2,"0");return `${m}:${s}`;}
function buildSimulatorExam(n){
  const base=buildPracticeExam(n);
  const frq=[{unit:2,title:"Population and Migration",stimuli:[],scenario:"A country is moving from high birth and death rates toward lower death rates while birth rates remain high. Its cities are also receiving large numbers of rural migrants.",parts:[["A","Identify","Identify the demographic model that best explains the country’s population change.","The Demographic Transition Model explains the change."],["B","Describe","Describe one population pattern likely shown by this country’s population pyramid.","The population pyramid would likely have a wide base, showing many young people and high birth rates."],["C","Explain","Explain one challenge this country may face because of rapid urban growth.","Rapid urban growth can strain housing and infrastructure because many migrants arrive faster than governments can provide services."],["D","Explain","Explain one reason rural residents may migrate to cities.","Rural residents may migrate to cities because urban areas offer more jobs, schools, health care, and services."],["E","Describe","Describe one likely effect of a high youth dependency ratio.","A high youth dependency ratio increases demand for schools, child health care, and support from the working-age population."],["F","Explain","Explain how increased educational opportunities for women may affect fertility rates.","Greater educational opportunities can lower fertility because they often delay marriage and childbirth and expand employment choices."],["G","Explain","Explain one way rapid rural-to-urban migration may change the country’s settlement pattern.","Rural-to-urban migration can increase urbanization and the growth of large cities because migrants concentrate near jobs and services."]]},{unit:5,title:"Agricultural Land Use Model",stimuli:["vonthunen"],scenario:"A model shows agricultural activities arranged in rings around a central market.",parts:[["A","Identify","Identify the model shown by the stimulus.","The model is the Von Thünen agricultural land-use model."],["B","Describe","Describe the agricultural pattern shown in the model.","More perishable or expensive-to-transport goods are located closer to the market, while less perishable goods are farther away."],["C","Explain","Explain why dairy or market gardening is close to the market.","Dairy and market gardening are close to the market because these products spoil quickly and cost more to transport over long distances."],["D","Explain","Explain one limitation of the model in the real world.","The model is limited because real landscapes have roads, rivers, mountains, government policies, and multiple markets that change land-use patterns."],["E","Describe","Describe one assumption of the model.","The model assumes an isolated state with uniform terrain, one central market, and transportation costs that rise with distance."],["F","Explain","Explain how refrigeration could alter the model’s land-use pattern.","Refrigeration allows perishable products to travel farther without spoiling, so dairy and market gardening do not have to remain as close to the market."],["G","Explain","Explain how a major highway could change agricultural land values shown by the model.","A highway can lower travel time and transportation cost along its route, increasing the value of accessible land even when it is farther from the market."]]},{unit:6,title:"Urban Inequality and Scale of Analysis",stimuli:["globalChoro","localFood"],scenario:"Two GIS maps show the same issue at different scales: a broad regional pattern of urbanization and a neighborhood map of grocery access, transit, and income.",parts:[["A","Identify","Identify the geographic tool used to layer and analyze the maps.","GIS is the tool used to layer and analyze spatial data."],["B","Describe","Describe one pattern visible at the local scale.","At the local scale, some lower-income neighborhoods have fewer grocery stores or weaker transit access."],["C","Explain","Explain how changing the scale of analysis changes the interpretation.","Changing scale changes interpretation because national or global maps show broad regional patterns, while local maps reveal neighborhood-level inequality that larger scales hide."],["D","Explain","Explain one policy that could reduce the local inequality shown on the map.","A city could improve transit access, incentivize grocery stores, or require mixed-income development because these policies increase access to services for underserved neighborhoods."],["E","Describe","Describe one pattern that the broad regional map may show more clearly than the neighborhood map.","The regional map may show broad concentrations of urbanization or differences among metropolitan regions more clearly than the neighborhood map."],["F","Explain","Explain why the two maps could lead policymakers to different conclusions.","The maps can lead to different conclusions because regional aggregation emphasizes broad trends while local data reveal inequalities hidden within the regional average."],["G","Explain","Explain how the local map could be used to support an environmental-justice decision.","The local map can identify underserved neighborhoods and help direct transit, food access, or infrastructure investment toward populations experiencing unequal access."]]}];
  return{title:`AP Simulator ${n}`,mcq:base.mcq,frq};
}
function simSetMcq(i,choice){if(simSubmitted)return;simMcqAnswers[i]=choice;render();}
function simSetFrq(i,val){simFrqAnswers[i]=val;}
function simSubmit(){try{const exam=buildSimulatorExam(simExam),feedback={};exam.frq.forEach((p,i)=>feedback[i]=gradeOneFrq(p,simFrqAnswers[i]||""));simFrqFeedback=feedback;simSubmitted=true;simPhase="results";if(simTimer)clearInterval(simTimer);}catch(e){console.error('Simulator submission failed',e);simSubmitted=false;}render();}
function simResultsHtml(exam){const mcqCorrect=exam.mcq.filter((q,i)=>simMcqAnswers[i]===q.answer).length;const frqEarned=Object.values(simFrqFeedback).reduce((sum,f)=>sum+(f?f.score:0),0);const frqPossible=Object.values(simFrqFeedback).reduce((sum,f)=>sum+(f?f.total:0),0)||21;const est=estimateApScore(mcqCorrect,frqEarned,frqPossible);const missedByUnit={};exam.mcq.forEach((q,i)=>{if(simMcqAnswers[i]!==q.answer)missedByUnit[q.unit]=(missedByUnit[q.unit]||0)+1;});const weakRows=Object.entries(missedByUnit).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([u,n])=>`<div class="readiness-action"><b>Unit ${u}: ${n} missed</b><p>Study flashcards, then answer 5 MCQs and one FRQ part from this unit.</p></div>`).join("")||`<div class="box-good">No major MCQ weak spot found.</div>`;return `<section class="card"><h2>🎓 AP Simulator Score Report</h2><div class="sim-report-grid"><div class="sim-report-card"><b>${mcqCorrect}/60</b><span>MCQ raw</span></div><div class="sim-report-card"><b>${frqEarned}/${frqPossible}</b><span>FRQ estimate</span></div><div class="sim-report-card"><b>${est.composite}/120</b><span>composite</span></div><div class="sim-report-card"><b>${est.ap}</b><span>AP score estimate</span></div></div><div class="box-yellow"><b>Important:</b> This is a practice estimate, not an official College Board score. Real cut scores change each year.</div><h3>What to study next</h3>${weakRows}</section>`;}
function simIntroPage(){return `<main><section class="sim-hero"><h2>🎓 Full AP Human Geography Simulator</h2><p>This mode is built to feel closer to the real AP structure: timed sections, stimulus-based MCQs, three FRQs, and a score report.</p><div class="sim-status"><span>Section I: 60 MCQs / 60 minutes</span><span>Section II: 3 FRQs / 75 minutes</span><span>MCQ = 50%</span><span>FRQ = 50%</span></div></section><section class="card"><h2>Choose a simulator version</h2><div class="filter-row">${[1,2,3].map(n=>`<button class="filter-btn ${simExam===n?'active':''}" onclick="simSelectExam(${n})">Simulator ${n}</button>`).join("")}</div><div class="box-info"><b>Student directions</b><p>Start with MCQ. When finished, move to FRQ. The score report appears after final submission and shows missed concepts, why answers were wrong, and rewrite suggestions.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn-primary" onclick="simStart('mcq')">Start Section I: MCQ</button><button class="btn-secondary" onclick="simStart('frq')">Skip to FRQ practice</button></div></section></main>`;}
function simMcqPage(){let exam;try{exam=buildSimulatorExam(simExam)}catch(e){console.error("Simulator assembly failed",e);return examBuildWarning()}const answered=Object.keys(simMcqAnswers).length;return `<main><div class="sim-timer"><span><b id="simCountdown">${simTimerText()}</b> Section I: Multiple Choice</span><div><button class="btn-sm btn-secondary" onclick="simPause()">Pause</button> <button class="btn-sm btn-primary" onclick="simStart('frq')">Go to FRQ</button></div></div><section class="card"><h2>${exam.title}: Section I</h2><p>Answer 60 questions. Some include map/data/model stimulus cues, like the digital AP exam.</p><div class="sim-nav-grid">${exam.mcq.map((q,i)=>`<button class="sim-bubble ${simMcqAnswers[i]?'done':''}" onclick="document.getElementById('simq${i}').scrollIntoView({behavior:'smooth'})">${i+1}</button>`).join("")}</div><p><b>${answered}/60 answered</b></p></section><section class="card">${exam.mcq.map((q,i)=>`<div class="exam-question" id="simq${i}"><b>${i+1}. ${q.q}</b>${q.stimulus?q.stimulus.html:''}<div style="margin-top:8px">${q.choices.map((c,ci)=>`<button class="exam-choice ${simMcqAnswers[i]===c?'selected':''}" onclick="simSetMcq(${i},'${String(c).replace(/'/g,"\\'")}')"><b>${['A','B','C','D'][ci]}.</b> ${c}</button>`).join("")}</div></div>`).join("")}</section><section class="card"><button class="btn-primary" onclick="simStart('frq')">Finish MCQ and start FRQ section</button></section></main>`;}
function simFrqStimuliHtml(p){if(!p.stimuli||!p.stimuli.length)return '';return `<div class="grid2">${p.stimuli.map(st=>`<div class="sim-stimulus"><b>Stimulus</b><div class="diagram-wrap">${['globalChoro','nationalDots','localFood','compare'].includes(st)?scaleSvg(st):diagramSvg(st)}</div></div>`).join("")}</div>`;}
function simFrqPage(){let exam;try{exam=buildSimulatorExam(simExam)}catch(e){console.error("Simulator assembly failed",e);return examBuildWarning()}return `<main><div class="sim-timer"><span><b id="simCountdown">${simTimerText()}</b> Section II: Free Response</span><div><button class="btn-sm btn-secondary" onclick="simPause()">Pause</button> <button class="btn-sm btn-primary" onclick="simSubmit()">Submit full simulator</button></div></div><section class="card"><h2>${exam.title}: Section II</h2><p>Write short labeled answers. This is not a five-paragraph essay. Label A through G and use <b>because</b> for explain prompts.</p><div class="box-yellow"><b>FRQ structure:</b> Q1 text only. Q2 has one stimulus. Q3 has two stimuli and scale-of-analysis practice.</div></section>${exam.frq.map((p,i)=>`<section class="card"><h2>FRQ ${i+1}: ${p.title}</h2><span class="pill" style="background:#e0e7ff;color:#3730a3">Unit ${p.unit}</span><div class="scenario-box"><b>Scenario</b><p>${p.scenario}</p></div>${simFrqStimuliHtml(p)}${p.parts.map(part=>`<div class="sim-frq-part"><b>${part[0]}. ${part[1]}</b><p>${part[2]}</p><p class="frame-hint">Point move: ${part[1]==='Explain'?'Use because/therefore and show cause-effect.':part[1]==='Describe'?'Give one clear characteristic or pattern.':'Name the correct term or concept.'}</p></div>`).join("")}<textarea class="answer-textarea" placeholder="Label your answers A, B, C, D, E, F, G..." oninput="simSetFrq(${i},this.value)">${htmlEscape(simFrqAnswers[i]||"")}</textarea></section>`).join("")}<section class="card"><button class="btn-primary" onclick="simSubmit()">Submit and get AP-style score report</button><button class="btn-secondary" onclick="simResetAll()">Reset simulator</button></section></main>`;}
function simResultsPage(){let exam;try{exam=buildSimulatorExam(simExam)}catch(e){console.error("Simulator assembly failed",e);return examBuildWarning()}return `<main>${simResultsHtml(exam)}<section class="card"><h2>Multiple Choice Review</h2>${exam.mcq.map((q,i)=>`<div class="exam-question"><b>${i+1}. ${q.q}</b>${q.stimulus?q.stimulus.html:''}<div class="${simMcqAnswers[i]===q.answer?'explain-good':'explain-bad'} explain-box"><b>${simMcqAnswers[i]===q.answer?'Correct':'Correct answer: '+q.answer}</b><br>${q.why}<br><b>Your answer:</b> ${simMcqAnswers[i]||'blank'}</div></div>`).join("")}</section><section class="card"><h2>FRQ Review + Rewrite Help</h2>${exam.frq.map((p,i)=>`<div class="exam-frq"><h3>FRQ ${i+1}: ${p.title}</h3>${simFrqFeedback[i]?`<div class="box-info"><b>Estimated score: ${simFrqFeedback[i].score}/${simFrqFeedback[i].total}</b>${simFrqFeedback[i].parts.map(r=>`<div class="part-result ${r.earned?'part-earned':'part-missing'}"><b>${r.earned?'✅':'⬜'} Part ${r.part}</b><br>${r.note}<div class="part-fix"><b>Rewrite/model:</b> ${r.fix}</div></div>`).join("")}</div>`:''}</div>`).join("")}</section><section class="card"><button class="btn-primary" onclick="simResetAll()">Try another simulator</button></section></main>`;}
function apSimulatorPage(){if(simPhase==="mcq")return simMcqPage();if(simPhase==="frq")return simFrqPage();if(simPhase==="results")return simResultsPage();return simIntroPage();}


// Uses embedded, actual public/government map images with attribution.
// No iframes: school filters often block embedded Census/NASA map viewers.
const actualMapPractice=[
  {
    scale:"Global Night Lights",
    title:"Global Human Settlement Pattern — NASA Black Marble 2016",
    kind:"embedded",
    imageKey:"blackMarble",
    sourceUrl:"https://svs.gsfc.nasa.gov/30876/",
    source:"NASA Scientific Visualization Studio, Black Marble 2016. Credit: NASA's Goddard Space Flight Center.",
    layers:["satellite night lights","urbanization","population clustering","economic development"],
    question:"A. Identify one world region with a high concentration of lights. B. Describe the global spatial pattern shown. C. Explain one limitation of using night lights as a measure of population or development.",
    answer:"A strong answer identifies Europe, South Asia, East Asia, Japan, or the eastern United States. The map shows clustered lights in urbanized and economically developed regions, especially coasts and large metropolitan corridors. A limitation is that night lights measure artificial light, not population directly, so electrification, wealth, energy use, or government policy can affect brightness."
  },
  {
    scale:"U.S. Dot Distribution",
    title:"2020 U.S. Population Distribution — Census Dot Map",
    kind:"embedded",
    imageKey:"censusPopulation",
    sourceUrl:"https://www.census.gov/library/visualizations/2021/geo/population-distribution-2020.html",
    source:"U.S. Census Bureau, 2020 Population Distribution in the United States and Puerto Rico. Page-size dot distribution map; one dot represents 7,500 people.",
    layers:["dot distribution","population density","metropolitan clusters","regional comparison"],
    question:"A. Identify what each dot represents. B. Describe one population distribution pattern in the United States. C. Explain one advantage of a dot distribution map over a choropleth map.",
    answer:"A strong answer says each dot represents 7,500 people. The population is clustered along coasts, major metropolitan areas, and parts of the eastern United States, with lower density in much of the Mountain West. A dot map can show where people are clustered within an area instead of shading an entire state or county as if population were evenly distributed."
  },
  {
    scale:"Scale Comparison",
    title:"Same Issue, Different Scale — Global vs. National Pattern",
    kind:"compare",
    sourceUrl:"https://www.census.gov/library/visualizations/2021/geo/population-distribution-2020.html",
    secondSourceUrl:"https://svs.gsfc.nasa.gov/30876/",
    source:"NASA Black Marble 2016 and U.S. Census Bureau 2020 Population Distribution map.",
    layers:["global scale","national scale","settlement patterns","scale of analysis"],
    question:"A. Identify which map is better for studying global urbanization. B. Identify which map is better for studying U.S. population distribution. C. Explain how changing scale changes the pattern a geographer sees.",
    answer:"NASA night lights are better for global urbanization because they show worldwide human settlement and activity. The Census dot map is better for U.S. population distribution because it shows where people cluster inside the United States. Changing scale changes interpretation because global maps show broad world regions, while national maps reveal more detailed internal clusters and gaps."
  }
];

function actualMapMedia(map){
  const safeTitle=htmlEscape(map.title);
  if(map.kind==="compare"){
    return `<div class="real-map-compare"><img class="real-map-img" src="${REAL_MAP_IMAGES.blackMarble}" alt="NASA Black Marble 2016 global night lights map"><img class="real-map-img" src="${REAL_MAP_IMAGES.censusPopulation}" alt="U.S. Census Bureau 2020 population distribution dot map"></div>`;
  }
  const img=REAL_MAP_IMAGES[map.imageKey] || REAL_MAP_IMAGES.censusPopulation || REAL_MAP_IMAGES.blackMarble;
  return `<img class="real-map-img" src="${img}" alt="${safeTitle}" loading="eager">`;
}

function sourceLinks(sp){
  const links=[];
  if(sp.sourceUrl) links.push(`<a href="${sp.sourceUrl}" target="_blank" rel="noopener">Open source/original map</a>`);
  if(sp.secondSourceUrl) links.push(`<a href="${sp.secondSourceUrl}" target="_blank" rel="noopener">Open second source</a>`);
  return links.length?`<div class="source-note" style="margin-top:8px">${links.join(" · ")}</div>`:"";
}

function modelsMapsPage(){
 const m=modelBank[selectedModel]||modelBank[0];
 const sp=actualMapPractice[selectedScale]||actualMapPractice[0];
 return `<main><section class="card"><h2>🗺️ Models & Real GIS Maps</h2><p>This version uses embedded static map images from public/government sources so the map panels load even when school filters block external iframes.</p><div class="model-map-toolbar"><button class="filter-btn ${modelMapView==="models"?"active":""}" onclick="modelMapView='models';render()">Models</button><button class="filter-btn ${modelMapView==="maps"?"active":""}" onclick="modelMapView='maps';render()">Real GIS Maps</button></div><div class="source-note"><b>Source/copyright note:</b> Map images are credited in the app. The live Census GIS viewer opens in a new tab instead of being embedded, which is more reliable on school devices.</div></section>${modelMapView==="models"?modelsPanel(m):mapsPanel(sp)}</main>`;
}

function mapsPanel(sp){return `<section class="card"><h2>🌍 Real GIS + Scale of Analysis Practice</h2><p>Students practice with actual map stimuli, then answer AP-style identify/describe/explain questions. These are static in-app images; live tools open in a separate tab.</p><div class="filter-row">${actualMapPractice.map((x,i)=>`<button class="filter-btn ${selectedScale===i?"active":""}" onclick="selectedScale=${i};scaleAnswer='';scaleFeedback=null;render()">${x.scale}</button>`).join("")}</div><div class="scale-map-grid"><div class="map-practice-card"><h3>${sp.title}</h3><div class="diagram-wrap real-map-wrap">${actualMapMedia(sp)}</div><p class="source-note"><b>Attribution:</b> ${sp.source}</p>${sourceLinks(sp)}<div class="map-layer-note"><b>Layers/patterns to notice:</b> ${sp.layers.join(" + ")}</div></div><div class="map-practice-card"><h3>AP-style map question</h3><div class="map-question"><b>${sp.question}</b></div><div class="box-yellow" style="margin:10px 0"><b>Answer recipe</b><p>1. Identify exactly what the map shows. 2. Describe a spatial pattern using location words. 3. Explain why the pattern matters or what the scale hides/reveals.</p></div><textarea class="answer-textarea" style="min-height:150px" placeholder="A. The map shows... B. The spatial pattern is... C. This matters because..." oninput="scaleAnswer=this.value">${htmlEscape(scaleAnswer)}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn-primary" onclick="gradeScaleAnswer()">Check my answer</button><button class="btn-secondary" onclick="scaleAnswer='';scaleFeedback=null;render()">Reset</button></div>${scaleFeedback?`<div class="${scaleFeedback.ok?"box-good":"box-warn"}" style="margin-top:12px"><b>${scaleFeedback.ok?"Strong AP map answer":"Needs a more AP-style rewrite"}</b><p>${scaleFeedback.note}</p><p><b>Model answer:</b> ${sp.answer}</p><p><b>Rewrite move:</b> ${scaleFeedback.rewrite}</p></div>`:""}</div></div><section class="card" style="margin-top:18px"><h2>Teacher note</h2><p>This section avoids embedded iframes because they often fail on school devices. The original sources remain linked for transparency and attribution.</p><div class="callout"><b>Best sentence frame</b><p>At the ___ scale, the map shows ____. This pattern is important because ____. A different scale would reveal/hide ____.</p></div></section></section>`}

// AP MASTERY TOOL: visual pyramid drills + mixed map/model FRQs + pathway
const modelExamples={
 "Demographic Transition Model":{example:"Niger as a Stage 2 example; Germany or Japan as Stage 4/5 examples.",why:"Niger has high birth rates and falling death rates, while Germany/Japan have low fertility and aging populations.",limit:"The DTM assumes countries move through stages in a similar order, but war, policy, migration, and disease can change the pattern."},
 "Population Pyramid":{example:"Niger/Uganda = youthful rapid growth; United States/France = slow growth; Japan/Germany/Italy = aging; Russia/Bulgaria = decline; Syria/Ukraine can show irregular cohorts from conflict or migration.",why:"The shape shows age structure: a wide base signals high birth rates, while a narrow base and larger older cohorts show aging or decline.",limit:"A pyramid does not directly show causes; students must connect shape to fertility, mortality, migration, or historical events."},
 "Von Thünen Agricultural Model":{example:"Dairy farms and market gardening near large urban markets in the northeastern United States.",why:"Perishable or heavy products locate near markets because spoilage and transportation costs are high.",limit:"The model assumes flat land, one market, equal transportation, and no government policy, which is rarely true."},
 "Concentric Zone Model":{example:"Historical Chicago is the classic example used with Burgess’s model.",why:"Industrial-era cities expanded outward in rings from a CBD, with older housing and industry near the center.",limit:"Modern cities are shaped by highways, zoning, suburbs, and multiple centers, so rings are often imperfect."},
 "Sector Model":{example:"Chicago-style high-rent or industrial sectors extending along rail lines, highways, or lakefront corridors.",why:"Land uses often grow outward along transportation corridors rather than perfect circles.",limit:"It works less well in cities without dominant transit corridors or where policy strongly shapes development."},
 "Multiple Nuclei Model":{example:"Los Angeles, with Downtown LA, Hollywood, Santa Monica, Irvine/Orange County, and airport/industrial nodes.",why:"Large cities often have multiple centers of employment, retail, entertainment, and industry.",limit:"The boundaries between nodes can be fuzzy, and the model can be harder for students to label clearly."},
 "Latin American City Model":{example:"Mexico City, where wealthier development may extend along a commercial spine while informal settlements appear on the urban edge.",why:"Colonial history, rapid urbanization, and inequality shape land-use patterns.",limit:"Not every Latin American city follows the model, and newer development can change the pattern."},
 "Rostow's Stages of Growth":{example:"South Korea is often used as an example of rapid industrialization and movement toward high mass consumption.",why:"Investment, manufacturing growth, exports, and technology helped transform the economy.",limit:"The model is criticized for assuming all countries can follow the same path and for ignoring colonialism and unequal trade."},
 "Wallerstein World-Systems":{example:"United States/Germany/Japan as core areas; parts of Sub-Saharan Africa or Latin America as periphery/semi-periphery depending on industry and trade.",why:"Core countries control high-value production while peripheral areas often export raw materials or low-wage labor.",limit:"It can oversimplify countries and does not always capture rapid development or regional variation."},
 "Weber Least-Cost Theory":{example:"Steel mills historically located near coal and iron ore in Pennsylvania and the Great Lakes region.",why:"Bulky raw materials made transportation costs important, so firms located where total costs were lower.",limit:"Modern footloose industries, container shipping, and technology reduce the importance of raw-material location."}
};

const pyramidDrills=[
 {type:"rapid",name:"Rapid Growth / Expansive",places:"Niger, Uganda, Afghanistan",answer:"Rapid Growth / Expansive",choices:["Rapid Growth / Expansive","Stable / Slow Growth","Aging / Contracting","Irregular / Migration Impact"],describe:"Wide base with many children and a narrow top.",explain:"This suggests high birth rates and future growth because a large share of the population has not reached reproductive age.",ap:"Often connects to DTM Stage 2, youth dependency, school demand, and future job pressure."},
 {type:"stable",name:"Stable / Slow Growth",places:"United States, France",answer:"Stable / Slow Growth",choices:["Declining / Negative Growth","Stable / Slow Growth","Rapid Growth / Expansive","War Impact / Missing Cohort"],describe:"More rectangular sides with a balanced working-age population.",explain:"This suggests slower growth because birth and death rates are relatively low and more balanced.",ap:"Often connects to DTM Stage 3/4, moderate dependency, and stable labor supply."},
 {type:"aging",name:"Aging / Contracting",places:"Japan, Germany, Italy",answer:"Aging / Contracting",choices:["Rapid Growth / Expansive","Aging / Contracting","Youthful Population","High Immigration Only"],describe:"Narrow base with relatively larger older cohorts.",explain:"This suggests low fertility and an aging population because fewer children are being born to replace older generations.",ap:"Often connects to pensions, health care, elderly dependency, and pronatalist policy."},
 {type:"decline",name:"Declining / Negative Growth",places:"Russia, Bulgaria, parts of Eastern Europe",answer:"Declining / Negative Growth",choices:["Declining / Negative Growth","Rapid Growth / Expansive","Stable / Slow Growth","Stage 2 Growth"],describe:"Small younger cohorts compared with middle or older cohorts.",explain:"This suggests population decline because births are not replacing the existing population.",ap:"Often connects to labor shortages, shrinking tax base, and aging infrastructure demands."},
 {type:"irregular",name:"Irregular / Migration or Conflict Impact",places:"Syria, Ukraine, Gulf states with labor migration",answer:"Irregular / Migration or Conflict Impact",choices:["Stable / Slow Growth","Irregular / Migration or Conflict Impact","Rapid Growth / Expansive","Concentric Zone Pattern"],describe:"Uneven bulges, gaps, or one sex/age cohort larger than expected.",explain:"This suggests a historical disruption because war, disease, or migration can remove or add specific cohorts.",ap:"Often connects to refugees, guest workers, gender imbalance, or missing cohorts after conflict."}
];

function pyramidSvg(type){
 const rows=["75+","65-74","55-64","45-54","35-44","25-34","15-24","0-14"];
 const widths={rapid:[18,28,42,58,78,102,132,168],stable:[72,82,92,100,104,108,112,116],aging:[116,128,124,112,92,70,54,42],decline:[110,124,126,116,94,72,48,34],irregular:[60,90,70,120,52,140,86,126]}[type]||[50,70,90,110,130,150,170,190];
 return `<svg class="pyramid-svg" viewBox="0 0 640 430" role="img" aria-label="population pyramid"><rect width="640" height="430" rx="18" fill="#ffffff"/><text x="320" y="30" text-anchor="middle" font-size="20" font-weight="900">Population Pyramid Practice</text><text x="230" y="60" text-anchor="middle" font-weight="700">Male</text><text x="410" y="60" text-anchor="middle" font-weight="700">Female</text><line x1="320" y1="70" x2="320" y2="375" stroke="#334155" stroke-width="2"/>${rows.map((r,i)=>{const y=82+i*36,w=widths[i];return `<text x="55" y="${y+16}" font-size="13" fill="#475569">${r}</text><rect x="${320-w}" y="${y}" width="${w}" height="24" fill="#dbeafe" stroke="#60a5fa"/><rect x="320" y="${y}" width="${w}" height="24" fill="#dcfce7" stroke="#22c55e"/>`;}).join("")}<text x="320" y="405" text-anchor="middle" font-size="13" fill="#475569">Read the base, middle, top, and any missing/bulging cohorts.</text></svg>`;
}

function getMasterySnapshot(){
 const attempted=stats.total||0;
 const accuracy=attempted?Math.round(stats.correct/attempted*100):0;
 const weak=getWeakestUnit();
 const flashNeed=flashcards.filter(c=>flashProgress[flashKey(c)]!=="got").length;
 return {attempted,accuracy,weak,flashNeed};
}

function apMasteryPage(){
 const snap=getMasterySnapshot();
 if(masteryView==="pyramids") return pyramidDrillsPage();
 if(masteryView==="mixed") return mixedFrqPage();
 if(masteryView==="exams") return `<main><section class="card"><h2>🎓 Full AP Practice</h2><p>Use these after students have done targeted practice. The simulator keeps AP timing and gives an estimated score report.</p><div class="mastery-actions"><button class="btn-primary" onclick="go('simulator')">Open AP Simulator</button><button class="btn-secondary" onclick="go('practice')">Open Practice Exams</button><button class="btn-secondary" onclick="masteryView='dashboard';render()">Back to Mastery</button></div></section></main>`;
 return `<main><section class="card"><h2>🏆 AP Mastery Dashboard</h2><p>This is the student pathway: diagnose, practice the weak skill, then prove it with AP-style questions.</p><div class="mastery-grid"><div class="mastery-tile"><b>${snap.accuracy||'—'}%</b><span>Quiz accuracy</span><p>${snap.attempted} MCQs attempted</p></div><div class="mastery-tile"><b>${snap.weak?`Unit ${snap.weak.unit}`:'No weak unit yet'}</b><span>Current target</span><p>${snap.weak?snap.weak.name:'Take an adaptive quiz to find one.'}</p></div><div class="mastery-tile"><b>${snap.flashNeed}</b><span>Vocab cards not mastered</span><p>Use Key Terms → Flashcards.</p></div></div><div class="box-yellow"><b>Recommended next step:</b> ${snap.weak?`Practice Unit ${snap.weak.unit} with an adaptive quiz, then complete one matching FRQ.`:'Start with a 10-question adaptive quiz.'}</div><div class="mastery-actions"><button class="btn-primary" onclick="startAdaptiveQuiz()">Start adaptive quiz</button><button class="btn-secondary" onclick="masteryView='pyramids';render()">📊 Pyramid drills</button><button class="btn-secondary" onclick="masteryView='mixed';render()">🗺️ Mixed map/model FRQs</button><button class="btn-secondary" onclick="go('models')">Study models & real GIS maps</button><button class="btn-danger" onclick="masteryView='exams';render()">Take full AP practice</button></div></section><section class="card"><h2>Efficient 20-minute path</h2><div class="readiness-checks"><button class="check-btn" onclick="startAdaptiveQuiz()">1. Answer 10 adaptive MCQs</button><button class="check-btn" onclick="masteryView='pyramids';render()">2. Do one pyramid drill</button><button class="check-btn" onclick="masteryView='mixed';render()">3. Write one mixed stimulus FRQ</button><button class="check-btn" onclick="go('terms');termView='flashcards';flashMode='need';render()">4. Review only missed vocab</button></div></section></main>`;
}

function pyramidDrillsPage(){
 const p=pyramidDrills[pyramidDrillIndex%pyramidDrills.length];
 return `<main><section class="card"><div class="mastery-mini-nav"><button class="btn-secondary btn-sm" onclick="masteryView='dashboard';render()">← Mastery Dashboard</button><button class="btn-secondary btn-sm" onclick="pyramidSelected='';pyramidFeedback=null;pyramidDrillIndex=(pyramidDrillIndex+1)%pyramidDrills.length;render()">Next pyramid</button></div><h2>📊 Population Pyramid Drill</h2><p>Goal: identify the shape quickly, then describe and explain it in AP language.</p><div class="pyramid-practice-layout"><div class="pyramid-visual">${pyramidSvg(p.type)}<div class="box-info"><b>Possible locations:</b> ${p.places}</div></div><div><h3>A. Identify the pyramid type</h3>${p.choices.map(c=>`<button class="mastery-choice ${pyramidSelected===c?'selected':''} ${pyramidFeedback&&(c===p.answer?'correct':pyramidSelected===c&&c!==p.answer?'wrong':'')}" onclick="selectPyramidAnswer('${c.replace(/'/g,"\'")}')">${c}</button>`).join('')}<h3>B. Describe one feature</h3><div class="box-yellow">Use: “The pyramid has ___, which shows ___.”</div><h3>C. Explain one consequence</h3><div class="box-yellow">Use: “This creates ___ because ___.”</div>${pyramidFeedback?`<div class="${pyramidFeedback.ok?'box-good':'box-warn'}" style="margin-top:12px"><b>${pyramidFeedback.ok?'Correct':'Not quite'}</b><p>${pyramidFeedback.note}</p><p><b>Describe:</b> ${p.describe}</p><p><b>Explain:</b> ${p.explain}</p><p><b>AP use:</b> ${p.ap}</p></div>`:''}</div></div></section></main>`;
}
function selectPyramidAnswer(choice){const p=pyramidDrills[pyramidDrillIndex%pyramidDrills.length];pyramidSelected=choice;pyramidFeedback={ok:choice===p.answer,note:choice===p.answer?`Yes — this is a ${p.answer} pyramid.`:`Correct answer: ${p.answer}. Look at the base first, then the middle and top.`};render();}

const mixedStimulusFrqs=[
 {title:"Population Pyramid + DTM",unit:2,visual:"rapid",parts:[
  {label:"A",task:"Identify",q:"Identify the population pyramid pattern shown.",must:["rapid","expansive","wide base","growth"],model:"The pyramid shows rapid growth/expansive structure because it has a wide base."},
  {label:"B",task:"Describe",q:"Describe one feature of the population structure.",must:["wide","young","children","base"],model:"One feature is a wide base, meaning the population has many young people."},
  {label:"C",task:"Explain",q:"Explain one future challenge this country may face.",must:["because","school","jobs","dependency","housing","services"],model:"The country may struggle to provide schools and jobs because a large youth population will need education and employment."}
 ]},
 {title:"Von Thünen + Market Distance",unit:5,visual:"vonthunen",parts:[
  {label:"A",task:"Identify",q:"Identify the agricultural model shown.",must:["von","thunen","thünen"],model:"The model is the Von Thünen agricultural land-use model."},
  {label:"B",task:"Describe",q:"Describe the pattern of agricultural land use.",must:["rings","market","closer","distance"],model:"Agricultural activities are arranged in rings around a central market."},
  {label:"C",task:"Explain",q:"Explain why dairy or market gardening is close to the market.",must:["because","perishable","spoil","transport","cost"],model:"Dairy is close to the market because it spoils quickly and costs more to transport over long distances."}
 ]},
 {title:"Real GIS Map + Scale of Analysis",unit:1,visual:"map",parts:[
  {label:"A",task:"Identify",q:"Identify the geographic tool used to layer and analyze spatial data.",must:["gis","geographic information"],model:"GIS is used to layer and analyze spatial data."},
  {label:"B",task:"Describe",q:"Describe one spatial pattern visible at a broad scale.",must:["cluster","pattern","urban","coastal","uneven","distribution"],model:"At a broad scale, population and light are clustered in urban/coastal areas rather than evenly distributed."},
  {label:"C",task:"Explain",q:"Explain how changing scale changes interpretation.",must:["because","scale","local","global","hide","reveal"],model:"Changing scale changes interpretation because global maps show broad patterns while local maps reveal neighborhood-level differences that broad maps hide."}
 ]}
];
function mixedVisual(frq){ if(frq.visual==="rapid") return pyramidSvg("rapid"); if(frq.visual==="vonthunen") return diagramSvg("vonthunen"); return actualMapMedia(actualMapPractice[0]); }
function mixedFrqPage(){const f=mixedStimulusFrqs[mixedFrqIndex%mixedStimulusFrqs.length];return `<main><section class="card"><div class="mastery-mini-nav"><button class="btn-secondary btn-sm" onclick="masteryView='dashboard';render()">← Mastery Dashboard</button><button class="btn-secondary btn-sm" onclick="mixedFrqIndex=(mixedFrqIndex+1)%mixedStimulusFrqs.length;mixedAnswers={};mixedFeedback=null;render()">Next mixed FRQ</button></div><h2>🗺️ Mixed Stimulus FRQ</h2><p>These combine models, maps, and AP command verbs.</p><div class="pyramid-practice-layout"><div class="pyramid-visual">${mixedVisual(f)}</div><div><span class="pill" style="background:#e0e7ff;color:#3730a3">Unit ${f.unit}</span><h3>${f.title}</h3>${f.parts.map(part=>`<div class="rubric-row"><b>${part.label}. ${part.task}:</b> ${part.q}<div class="frame-hint">${part.task==='Explain'?'Use because/therefore.':'Answer directly and use APHG vocabulary.'}</div><textarea class="answer-textarea" style="min-height:72px" placeholder="Answer part ${part.label}..." oninput="mixedAnswers['${part.label}']=this.value">${htmlEscape(mixedAnswers[part.label]||'')}</textarea>${mixedFeedback?renderMixedPartFeedback(part,mixedAnswers[part.label]||''):''}</div>`).join('')}<button class="btn-primary" onclick="gradeMixedFrq()">Check this FRQ</button><button class="btn-secondary" onclick="mixedAnswers={};mixedFeedback=null;render()">Reset</button></div></div></section></main>`;}
function gradeMixedFrq(){mixedFeedback=true;render();}
function renderMixedPartFeedback(part,ans){const t=(ans||'').toLowerCase();const hits=part.must.filter(k=>t.includes(k)).length;const ok=hits>=1 && (part.task!=='Explain'||/(because|therefore|this leads|as a result)/.test(t));return `<div class="${ok?'box-good':'box-warn'}" style="margin-top:8px"><b>${ok?'✅ Earned the point':'⬜ Not yet'}</b><p>${ok?'Your answer includes the required idea.':'To earn the point, include the key concept and show cause/effect when asked to explain.'}</p><p><b>Show me how to rewrite:</b> ${part.model}</p></div>`;}


// FINAL POLISH OVERRIDES: clearer paths, map analysis, model labels, bug alias
function startAdaptiveQuiz(){ return startAdaptivePractice(); }
function startTwentyMinuteSession(){
  active='mastery'; masteryView='dashboard'; render();
}
function startVocabNeed(){ active='terms'; termView='flashcards'; flashMode='need'; render(); }
function startFrqHelp(){ active='frq'; render(); }
function startFullExam(){ active='simulator'; simPhase='intro'; render(); }

function homePage(){
  let snap={accuracy:null,attempted:0,weak:null};
  try{if(typeof getMasterySnapshot==='function')snap=getMasterySnapshot()||snap;}catch(e){}
  const accuracy=snap.attempted>=10&&Number.isFinite(snap.accuracy)?`${Math.round(snap.accuracy)}%`:'Building evidence';
  const weak=snap.weak?`Unit ${snap.weak.unit}: ${snap.weak.name}`:'Complete a short practice set and Study Buddy will find it.';
  let readiness=null;
  try{if(typeof window.__aphgReadinessEvidence==='function')readiness=window.__aphgReadinessEvidence();}catch(e){}
  const readinessHtml=!readiness?'<div class="box-info"><b>Complete some practice to build readiness evidence.</b></div>':`<div class="box-${readiness.enough?'good':readiness.done>=3?'yellow':'info'}" style="margin-top:14px"><b>${readiness.label}</b><p>Study Buddy does not turn limited practice into a precise “ready” percentage.</p><div style="display:grid;gap:6px">${readiness.checks.map(check=>`<div><b>${check.done?'✓':'○'} ${check.label}</b> <span style="color:#64748b">(${check.detail})</span></div>`).join('')}</div><p><b>${readiness.enough?'Broad evidence is present. Keep reviewing weak topics and use realistic full-exam practice.':'Build the unchecked evidence before treating a practice score as a readiness signal.'}</b></p></div>`;
  const cards=[
    ['test','📚 My test is coming up','Review one unit, its vocabulary and models, then check yourself with AP-style questions.'],
    ['learn','🧠 I don’t understand this yet','Get a short CED-aligned explanation, common mix-ups, and a worked example.'],
    ['misses','🎯 I keep missing questions','Practice weak topics and retry the same skill with a different question.'],
    ['vocab','📖 I know the vocab, but I can’t use it','Practice terms as geographic concepts, not just definitions.'],
    ['maps','🗺️ Maps & data confuse me','Practice maps, models, scale, patterns, and visual evidence.'],
    ['frq','✍️ I don’t know how to write an FRQ','Start with one command word and one AP-style sentence.'],
    ['ap','🏆 Am I ready for the AP exam?','Use mixed-unit AP-style practice and see what still needs work.']
  ];
  return `<main class="wrap student-proof-home"><section class="card student-proof-hero"><div class="student-proof-kicker">Start with your problem, not a feature name</div><h2>What do you need help with?</h2><p class="lead">Pick the sentence that sounds most like you. Study Buddy will take you to the right tool.</p><div class="student-proof-grid">${cards.map(card=>`<button type="button" class="student-proof-card" data-student-route="${card[0]}"><b>${card[1]}</b><span>${card[2]}</span></button>`).join('')}</div><div class="student-proof-unsure"><div><b>Not sure what to choose?</b><span>Tell Study Buddy what unit you’re in and how much time you have.</span></div><button type="button" class="btn-primary" data-student-route="unsure">Tell me what to do next</button></div></section><section class="card"><h2>My Progress</h2><p>This is a quick snapshot, not a grade. Practice updates it on this device.</p><div class="readiness-grid"><div class="readiness-tile"><b>${accuracy}</b><span>recent practice accuracy${snap.attempted<10?' (shown after 10 questions)':''}</span></div><div class="readiness-tile"><b>${snap.attempted||0}</b><span>questions practiced</span></div><div class="readiness-tile"><b>${weak}</b><span>recommended review</span></div></div>${readinessHtml}<div class="button-row" style="margin-top:14px"><button type="button" class="btn-primary" data-student-route="misses">Show me what to practice next</button><button type="button" class="btn-secondary" data-student-route="ap">Open AP practice</button></div></section></main>`;
}

function modelLabelPrompt(m){
  const name=(m.name||'').toLowerCase();
  if(name.includes('von')) return {q:'Labeling check: Which ring is closest to the market and why?',a:'Dairy/market gardening is closest because it is perishable and expensive to transport.'};
  if(name.includes('concentric')) return {q:'Labeling check: Where is the CBD located in this model?',a:'The CBD is in the center because it is the commercial core with the highest land value.'};
  if(name.includes('sector')) return {q:'Labeling check: What shape do land-use zones form?',a:'They form wedge-shaped sectors along transportation routes.'};
  if(name.includes('multiple')) return {q:'Labeling check: What is a nucleus/node?',a:'A node is a separate center of activity such as an airport, downtown, university, or retail district.'};
  if(name.includes('latin')) return {q:'Labeling check: Where are informal settlements often located?',a:'They are often on the urban periphery/outer edge where land is cheaper and services may be limited.'};
  if(name.includes('rosto')) return {q:'Labeling check: What stage shows rapid industrial growth?',a:'Takeoff is the stage with rapid industrial growth and investment.'};
  if(name.includes('wallerstein')) return {q:'Labeling check: What is the difference between core and periphery?',a:'Core areas control high-value production; periphery areas often provide raw materials or low-wage labor.'};
  if(name.includes('weber')) return {q:'Labeling check: What are the three costs Weber focuses on?',a:'Transportation, labor, and agglomeration costs.'};
  if(name.includes('pyramid')) return {q:'Labeling check: What does a wide base show?',a:'A wide base shows many young people and usually high birth rates.'};
  return {q:'Labeling check: What part of the model would an AP question most likely ask you to identify?',a:'Name the model, identify the pattern, apply it to a place, and explain one limitation.'};
}

function modelsPanel(m){
 const ex=modelExamples[m.name]||{}; const lp=modelLabelPrompt(m);
 return `<section class="card"><h2>📊 APHG Model Bank</h2><p>Use models as AP evidence: identify the model, describe the pattern, apply a real place, and explain a limitation.</p><div class="model-card-grid"><div class="model-list">${modelBank.map((x,i)=>`<button class="${i===selectedModel?'active':''}" onclick="selectedModel=${i};modelAnswer='';modelFeedback=null;render()"><b>Unit ${x.unit}</b><br>${x.name}<br><small>CED Topic ${x.ced}</small></button>`).join('')}</div><div><span class="pill" style="background:#e0e7ff;color:#3730a3">Unit ${m.unit} • Topic ${m.ced}</span><h2>${m.name}</h2><div class="diagram-wrap">${diagramSvg(m.svg)}</div><div class="model-checklist"><div><b>1. Identify</b><br>Name the model.</div><div><b>2. Describe</b><br>Say the visible pattern.</div><div><b>3. Explain</b><br>Use because/therefore.</div></div><div class="model-notes"><div class="box-info"><b>What this model shows</b><p>${m.why}</p></div><div class="box-yellow"><b>What students should look for</b><p>${m.look}</p></div></div><div class="model-example-grid"><div class="box-good"><b>Real-world example</b><p>${ex.example||'Use a specific country, city, or region that fits the model.'}</p></div><div class="box-info"><b>Why it fits</b><p>${ex.why||'Connect the model pattern to evidence from the place.'}</p></div><div class="box-warn"><b>Limitation</b><p>${ex.limit||'No model perfectly explains every real place.'}</p></div><div class="box-yellow"><b>AP move</b><p>Name the model, describe the pattern, apply a place, then explain a limitation.</p></div></div><div class="label-practice"><b>${lp.q}</b><p class="polish-note">Students should answer this before attempting the FRQ.</p><details><summary>Show answer</summary><p>${lp.a}</p></details></div><div class="map-question"><b>Image-based FRQ practice:</b><p>${m.frq}</p></div><textarea class="answer-textarea" style="min-height:110px" placeholder="Write 1–2 short labeled sentences. Use because/therefore for explain prompts." oninput="modelAnswer=this.value">${htmlEscape(modelAnswer)}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn-primary" onclick="gradeModelAnswer()">Check my answer</button><button class="btn-secondary" onclick="modelAnswer='';modelFeedback=null;render()">Reset</button><button class="btn-secondary" onclick="masteryView='mixed';active='mastery';render()">Practice mixed FRQ</button></div>${modelFeedback?`<div class="${modelFeedback.ok?'box-good':'box-warn'}" style="margin-top:12px"><b>${modelFeedback.ok?'Likely earns the point':'Needs a rewrite'}</b><p>${modelFeedback.note}</p><p><b>Model answer:</b> ${m.sample}</p></div>`:''}</div></div></section>`;
}


const interactiveScaleViews={
  global:{
    label:"Global",
    title:"Global scale: broad world pattern",
    map:`<svg class="scale-map-svg" viewBox="0 0 620 360" role="img" aria-label="Simplified global scale map showing broad population clusters"><rect width="620" height="360" rx="18" fill="#eff6ff"/><text x="310" y="30" text-anchor="middle" font-size="18" font-weight="900">Population / Settlement Pattern at GLOBAL Scale</text><g fill="#dbeafe" stroke="#64748b"><path d="M85 115 C120 80,185 90,205 125 C230 160,190 205,135 195 C90 188,55 150,85 115Z"/><path d="M275 95 C350 65,475 75,520 125 C560 170,525 230,430 225 C350 220,290 185,260 145 C245 125,250 105,275 95Z"/><path d="M300 235 C350 220,420 230,455 260 C480 282,460 315,405 320 C340 325,285 300,275 268 C270 252,280 242,300 235Z"/></g><g fill="#dc2626" opacity=".82"><circle cx="430" cy="138" r="25"/><circle cx="470" cy="165" r="20"/><circle cx="340" cy="150" r="18"/><circle cx="315" cy="115" r="14"/><circle cx="155" cy="145" r="13"/><circle cx="120" cy="125" r="9"/></g><text x="310" y="337" text-anchor="middle" font-size="13" fill="#334155">At this scale, students see big world regions, not neighborhood details.</text></svg>`,
    reveals:"Large world regions of high settlement, such as East Asia, South Asia, Europe, and parts of North America.",
    hides:"Local differences inside countries and cities, including neighborhood inequality or rural/urban gaps.",
    bestUse:"Comparing broad global patterns, urbanization, or development across world regions."
  },
  national:{
    label:"National",
    title:"National scale: inside one country",
    map:`<svg class="scale-map-svg" viewBox="0 0 620 360" role="img" aria-label="Simplified national scale map of the United States showing population clusters"><rect width="620" height="360" rx="18" fill="#f8fafc"/><text x="310" y="30" text-anchor="middle" font-size="18" font-weight="900">Population Pattern at NATIONAL Scale</text><path d="M105 170 L145 95 L255 80 L355 95 L485 90 L535 150 L500 235 L390 250 L275 235 L180 250 L105 205 Z" fill="#e0f2fe" stroke="#334155" stroke-width="2"/><g fill="#dc2626" opacity=".86"><circle cx="155" cy="155" r="15"/><circle cx="185" cy="210" r="12"/><circle cx="430" cy="135" r="15"/><circle cx="455" cy="170" r="17"/><circle cx="475" cy="205" r="13"/><circle cx="340" cy="150" r="10"/><circle cx="300" cy="205" r="8"/></g><g fill="#f59e0b" opacity=".75"><circle cx="245" cy="165" r="7"/><circle cx="370" cy="215" r="8"/><circle cx="120" cy="195" r="6"/></g><text x="310" y="325" text-anchor="middle" font-size="13" fill="#334155">At this scale, students see coasts, major cities, and regional gaps inside one country.</text></svg>`,
    reveals:"National clusters such as coasts, major metropolitan areas, and lower-density interior regions.",
    hides:"Block-by-block differences, neighborhood segregation, and exact local access to services.",
    bestUse:"Comparing regions within one country and identifying where population is clustered."
  },
  local:{
    label:"Local",
    title:"Local scale: neighborhood-level pattern",
    map:`<svg class="scale-map-svg" viewBox="0 0 620 360" role="img" aria-label="Simplified local GIS map showing neighborhood differences"><rect width="620" height="360" rx="18" fill="#fff"/><text x="310" y="30" text-anchor="middle" font-size="18" font-weight="900">Food Access / Services at LOCAL Scale</text><g stroke="#94a3b8" stroke-width="8" opacity=".8"><line x1="80" y1="85" x2="540" y2="85"/><line x1="80" y1="170" x2="540" y2="170"/><line x1="80" y1="255" x2="540" y2="255"/><line x1="165" y1="55" x2="165" y2="295"/><line x1="310" y1="55" x2="310" y2="295"/><line x1="455" y1="55" x2="455" y2="295"/></g><rect x="95" y="105" width="125" height="55" rx="8" fill="#fee2e2" stroke="#dc2626"/><rect x="95" y="190" width="125" height="55" rx="8" fill="#fee2e2" stroke="#dc2626"/><rect x="250" y="105" width="125" height="55" rx="8" fill="#fef3c7" stroke="#f59e0b"/><rect x="395" y="105" width="125" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/><rect x="395" y="190" width="125" height="55" rx="8" fill="#dcfce7" stroke="#16a34a"/><g fill="#2563eb"><circle cx="455" cy="132" r="8"/><circle cx="482" cy="218" r="8"/><circle cx="312" cy="132" r="8"/></g><text x="158" y="138" text-anchor="middle" font-size="12">low access</text><text x="158" y="223" text-anchor="middle" font-size="12">low access</text><text x="312" y="138" text-anchor="middle" font-size="12">mixed</text><text x="457" y="138" text-anchor="middle" font-size="12">high access</text><text x="457" y="223" text-anchor="middle" font-size="12">high access</text><text x="310" y="325" text-anchor="middle" font-size="13" fill="#334155">At this scale, students can see inequality between neighborhoods.</text></svg>`,
    reveals:"Neighborhood-level differences, such as which blocks have stores, transit, services, or food access.",
    hides:"Large national or global patterns because the view is too zoomed in to compare broad regions.",
    bestUse:"Explaining inequality, service access, segregation, food deserts, or local planning decisions."
  }
};

function interactiveScalePractice(){
  const v=interactiveScaleViews[interactiveScaleLevel]||interactiveScaleViews.global;
  return `<section class="interactive-scale-panel"><h2>🔎 Interactive Scale Toggle</h2><p>Click the same topic at different scales. The point is that <b>scale changes the story the data tells</b>.</p><div class="scale-toggle-row">${Object.keys(interactiveScaleViews).map(k=>`<button class="filter-btn ${interactiveScaleLevel===k?'active':''}" onclick="interactiveScaleLevel='${k}';scaleAnswer='';scaleFeedback=null;render()">${interactiveScaleViews[k].label}</button>`).join('')}</div><div class="scale-view-card"><div>${v.map}</div><div class="scale-insight"><h3>${v.title}</h3><p><b>Best use:</b> ${v.bestUse}</p><p><b>This scale reveals:</b> ${v.reveals}</p><p><b>This scale hides:</b> ${v.hides}</p><div class="box-yellow"><b>To earn full credit</b><p>You must explain <b>why</b> the scale changes the pattern. Use <b>because</b> and mention what the scale <b>reveals</b> or <b>hides</b>.</p></div><div class="callout"><b>AP sentence frame</b><p>At the <b>${v.label.toLowerCase()}</b> scale, the map reveals ____. It hides ____ because ____.</p></div></div></div><div class="scale-question-grid"><div><b>A. Identify</b><br>What scale are you viewing?</div><div><b>B. Describe</b><br>What pattern is visible?</div><div><b>C. Explain</b><br>What would a different scale reveal or hide?</div></div><div class="rubric-row" style="margin-top:12px"><b>Before moving on:</b> What new detail can you see at this scale that another scale would hide?</div><textarea class="answer-textarea" style="min-height:90px" placeholder="At this scale, I can see... A different scale would hide/reveal... because..."></textarea></section>`;
}

function mapsPanel(sp){
 return `<section class="card"><h2>🌍 Real GIS Map Practice</h2><p class="polish-note">Students use real map evidence, then practice the AP skill: identify the scale, describe the spatial pattern, and explain what another scale would reveal or hide.</p>${interactiveScalePractice()}<h2 style="margin-top:20px">Real map stimulus practice</h2><div class="filter-row">${actualMapPractice.map((x,i)=>`<button class="filter-btn ${selectedScale===i?'active':''}" onclick="selectedScale=${i};scaleAnswer='';scaleFeedback=null;render()">${x.scale}</button>`).join('')}</div><div class="scale-map-grid"><div class="map-practice-card"><h3>${sp.title}</h3><div class="diagram-wrap real-map-wrap">${actualMapMedia(sp)}</div><p class="source-note"><b>Source:</b> ${sp.source}</p>${sourceLinks(sp)}<div class="map-layer-note"><b>Look for:</b> ${sp.layers.join(' • ')}</div></div><div class="map-practice-card"><h3>Answer this AP-style question</h3><div class="map-question"><b>${sp.question}</b></div><div class="callout"><b>Use this frame</b><p>A. The map shows ____. B. The pattern is ____ because ____. C. At a different scale, this would reveal/hide ____.</p></div><textarea class="answer-textarea" style="min-height:150px" placeholder="A. The map shows...
B. The spatial pattern is... because...
C. Changing scale matters because..." oninput="scaleAnswer=this.value">${htmlEscape(scaleAnswer)}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn-primary" onclick="gradeScaleAnswer()">Check my answer</button><button class="btn-secondary" onclick="scaleAnswer='';scaleFeedback=null;render()">Reset</button></div>${scaleFeedback?`<div class="${scaleFeedback.ok?'box-good':'box-warn'}" style="margin-top:12px"><b>${scaleFeedback.ok?'Strong AP map answer':'Needs a more AP-style rewrite'}</b><p>${scaleFeedback.note}</p><p><b>Model answer:</b> ${sp.answer}</p><p><b>Rewrite move:</b> ${scaleFeedback.rewrite}</p></div>`:''}</div></div></section>`;
}

function pyramidDrillsPage(){
 const p=pyramidDrills[pyramidDrillIndex%pyramidDrills.length];
 return `<main><section class="card"><div class="mastery-mini-nav"><button class="btn-secondary btn-sm" onclick="masteryView='dashboard';render()">← Mastery Dashboard</button><button class="btn-secondary btn-sm" onclick="pyramidSelected='';pyramidFeedback=null;pyramidDrillIndex=(pyramidDrillIndex+1)%pyramidDrills.length;render()">Next pyramid</button></div><h2>📊 Population Pyramid Drill</h2><p>Goal: identify the shape quickly, then describe and explain it in AP language.</p><div class="student-rule"><b>Fast rule:</b> Look at the base first. Wide base = youthful/rapid growth. Narrow base = aging or decline. Uneven gaps = migration, war, disease, or major historical events.</div><div class="pyramid-practice-layout"><div class="pyramid-visual">${pyramidSvg(p.type)}<div class="box-info"><b>Possible locations:</b> ${p.places}</div></div><div><h3>A. Identify the pyramid type</h3>${p.choices.map(c=>`<button class="mastery-choice ${pyramidSelected===c?'selected':''} ${pyramidFeedback&&(c===p.answer?'correct':pyramidSelected===c&&c!==p.answer?'wrong':'')}" onclick="selectPyramidAnswer('${c.replace(/'/g,"\\'")}')">${c}</button>`).join('')}<h3>B. Describe one feature</h3><div class="box-yellow">Use: “The pyramid has ___, which shows ___.”</div><h3>C. Explain one consequence</h3><div class="box-yellow">Use: “This creates ___ because ___.”</div>${pyramidFeedback?`<div class="${pyramidFeedback.ok?'box-good':'box-warn'}" style="margin-top:12px"><b>${pyramidFeedback.ok?'Correct':'Not quite'}</b><p>${pyramidFeedback.note}</p><p><b>Describe:</b> ${p.describe}</p><p><b>Explain:</b> ${p.explain}</p><p><b>AP use:</b> ${p.ap}</p></div>`:''}</div></div></section></main>`;
}

function render(){
  renderNav();
  const app=document.getElementById("app");
  if(active==="home") app.innerHTML=homePage();
  else if(active==="quiz") app.innerHTML=quizPage();
  else if(active==="frq") app.innerHTML=frqPage();
  else if(active==="terms"){selectedUnit=selectedUnit||1;app.innerHTML=termsPage();}
  else if(active==="flashcards"){termView="flashcards";active="terms";app.innerHTML=termsPage();}
  else if(active==="practice") app.innerHTML=practiceExamsPage();
  else if(active==="simulator") app.innerHTML=apSimulatorPage();
  else if(active==="mastery") app.innerHTML=apMasteryPage();
  else if(active==="models") app.innerHTML=modelsMapsPage();
  else if(active==="plan") app.innerHTML=planPage();
  updateCountdown();
}

// Init
render();
setInterval(updateCountdown,60000);
