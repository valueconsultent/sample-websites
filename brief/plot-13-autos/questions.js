window.BRIEF = {
  id: 'plot-13-autos',
  client: 'Plot 13 Autos',
  steps: [
    { title: 'Your business', questions: [
      { name: 'business', short: 'Business name', ask: 'What is your business name?', need: true, auto: 'organization', hint: 'Write it exactly as it should appear on the website.' },
      { name: 'person', short: 'Contact person and role', ask: 'Your name and role', need: true, auto: 'name' },
      { name: 'phone', short: 'Phone', ask: 'Your phone number', type: 'tel', auto: 'tel', hint: 'Only if you would like us to call or message you.' },
      { name: 'email', short: 'Email', ask: 'Your email address', need: true, type: 'email', auto: 'email' },
      { name: 'where', short: 'Car lot address and opening hours', ask: 'Where is your car lot, and when is it open?', need: true, long: true, hint: 'Include any other branch, and a landmark that helps people find you.' },
      { name: 'story', short: 'About the business', ask: 'How long have you been in business, and what are you known for?', long: true },
      { name: 'cac', short: 'CAC registration', ask: 'Is the business registered with CAC?', one: true, pick: ['Yes', 'In progress', 'Not yet'], hint: 'Buyers look for this before they pay a deposit.' },
      { name: 'links', short: 'Current website and social pages', ask: 'Where are you online now?', long: true, hint: 'Paste your links or handles: Instagram, Facebook, TikTok, Jiji, or a website. Write none if you have none.' }
    ] },
    { title: 'Your cars', questions: [
      { name: 'kinds', short: 'Kinds of cars', ask: 'What kinds of cars do you sell?', need: true, pick: ['Foreign used', 'Brand new', 'Nigerian used', 'Cars imported to order'] },
      { name: 'count', short: 'Cars on the lot', ask: 'About how many cars are on your lot at one time?', need: true, one: true, pick: ['Under 10', '10 to 25', '26 to 50', 'More than 50'] },
      { name: 'monthly', short: 'Cars sold in a month', ask: 'About how many do you sell in a normal month?', hint: 'This tells us how often the website will change. A rough number is fine.' },
      { name: 'makes', short: 'Makes and models that sell best', ask: 'Which makes and models sell best for you?', long: true },
      { name: 'range', short: 'Price range', ask: 'What is your price range, from the cheapest car to the most expensive?', hint: 'For example: 8 million to 120 million naira.' },
      { name: 'from', short: 'Countries they import from', ask: 'Where do you import from?', pick: ['United States', 'Canada', 'United Kingdom', 'Germany or Belgium', 'Dubai', 'Japan', 'China', 'Another country'] },
      { name: 'stocklist', short: 'Stock list', ask: 'Attach your current stock list', files: '.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.jpg,.jpeg,.png', hint: 'Only if you have one. A clear photo of a written list is fine.' }
    ] },
    { title: 'Your buyers and goals', questions: [
      { name: 'goal', short: 'What the website must achieve', ask: 'What should this website do for you?', need: true, pick: ['Bring more serious enquiries', 'Bring more people to the lot', 'Reach buyers in other cities', 'Reach Nigerians abroad', 'Take deposits before cars arrive', 'Build trust in the business', 'Save time answering the same questions'] },
      { name: 'source', short: 'Where buyers come from now', ask: 'How do buyers find you now?', pick: ['They walk in', 'Referrals', 'Instagram', 'Facebook', 'TikTok', 'WhatsApp status', 'Jiji or other car sites', 'Agents'] },
      { name: 'buyers', short: 'Who buys', ask: 'Who buys from you most?', pick: ['Individuals and families', 'First-time car buyers', 'Business owners', 'Companies buying several cars', 'Ride-hailing drivers', 'Other dealers', 'Buyers abroad, for people at home'] },
      { name: 'worry', short: 'What buyers ask or worry about', ask: 'What do buyers ask or worry about before they pay?', long: true, hint: 'The website can answer these before they call you.' },
      { name: 'why', short: 'Why buyers choose them', ask: 'Why do people buy from you and not another dealer?', long: true },
      { name: 'rivals', short: 'Competitors', ask: 'Which other dealers do your buyers compare you with?', hint: 'Names, websites or social pages.' }
    ] },
    { title: 'Your online showroom', note: 'You have seen the sample showroom we designed. Tell us what to keep and what to change.', questions: [
      { name: 'features', short: 'Features wanted', ask: 'Which parts do you want on your website?', need: true, pick: ['Search and filter the cars', 'Look round each car, outside and inside', 'Ask about a car on WhatsApp', 'Book an inspection', 'Reserve a car', 'Cars arriving soon', 'Find me a car, for special orders', 'Sold cars, as proof', 'My own page to update cars and prices'] },
      { name: 'change', short: 'Changes to the sample', ask: 'What would you change or add in the sample?', long: true },
      { name: 'prices', short: 'Showing prices', ask: 'How should prices appear?', need: true, one: true, pick: ['Show the price of every car', 'Show the price, marked negotiable', 'Show some, hide some', 'No prices, buyers must ask'] },
      { name: 'whatsapp', short: 'WhatsApp number for enquiries', ask: 'Which WhatsApp number should enquiries go to?', need: true, type: 'tel', hint: 'It will be public. Choose one that somebody answers every day.' },
      { name: 'replies', short: 'Who answers enquiries', ask: 'Who will answer enquiries, and how quickly?' }
    ] },
    { title: 'Buying and trust', note: 'We only publish what you can stand behind, so tell us how it really works today.', questions: [
      { name: 'papers', short: 'Papers for each car', ask: 'Which papers can you show for every car?', need: true, pick: ['Customs duty papers', 'Shipping documents', 'Title from the last country', 'Chassis number (VIN) check', 'Vehicle history report', 'Receipt and change of ownership', 'It differs from car to car'] },
      { name: 'inspect', short: 'Inspections allowed', ask: 'What may a buyer do before paying?', pick: ['Walk in and inspect', 'Inspect by appointment', 'Bring their own mechanic', 'Take a test drive', 'See the car on a video call'] },
      { name: 'deposit', short: 'Deposits', ask: 'Do you accept a deposit to hold a car?', one: true, pick: ['Yes, refundable', 'Yes, not refundable', 'No', 'Not decided yet'] },
      { name: 'depositrules', short: 'Deposit rules', ask: 'If yes, how much is it, and how long do you hold the car?', hint: 'Also say what happens to the deposit if the buyer changes their mind.' },
      { name: 'payment', short: 'Ways to pay', ask: 'How can buyers pay you?', pick: ['Bank transfer', 'Card or online payment', 'Instalments', 'Bank or car loan', 'Swap their old car'] },
      { name: 'after', short: 'Warranty and returns', ask: 'What happens if a fault shows after the sale?', long: true, hint: 'For example: a warranty on the engine and gearbox, and for how long. Write none if there is none.' },
      { name: 'delivery', short: 'Delivery', ask: 'Do you deliver cars to other cities?', one: true, pick: ['Yes', 'No', 'We can arrange it'] }
    ] },
    { title: 'Look, photos and words', questions: [
      { name: 'logo', short: 'Logo', ask: 'Do you have a logo?', need: true, one: true, pick: ['Yes, use it as it is', 'Yes, but it needs improving', 'No, I need one'] },
      { name: 'logofile', short: 'Logo file', ask: 'Attach your logo', files: '.png,.jpg,.jpeg,.webp,.svg,.pdf,.ai,.eps,.psd,.zip', hint: 'The clearest copy you have. A photo of it is fine.' },
      { name: 'colours', short: 'Company colours', ask: 'What are your company colours?', need: true, hint: 'The sample uses dark red, black and off-white. Write "keep the sample colours" if you like them.' },
      { name: 'photos', short: 'Car photos now', ask: 'What photos of your cars do you have now?', one: true, pick: ['Clear photos of every car', 'Some good, some poor', 'Only a few', 'None yet'] },
      { name: 'camera', short: 'Who takes photos', ask: 'Who will photograph each new car?', one: true, pick: ['Me or my staff, with a phone', 'A photographer we hire', 'We need guidance or help'], hint: 'Each car needs about 10 photos, outside and inside. We will send you a simple list of angles.' },
      { name: 'proof', short: 'Reviews and buyer photos', ask: 'Do you have buyer reviews or handover photos we can publish?', long: true, hint: 'Share only those the buyers have agreed to make public.' },
      { name: 'likes', short: 'Websites they like', ask: 'Is there any website you like the look of?', hint: 'Paste one or two links. It can be any kind of business.' }
    ] },
    { title: 'Running the website', questions: [
      { name: 'updates', short: 'Who updates the cars', ask: 'Who will add new cars and mark sold ones?', need: true, one: true, pick: ['Me', 'My staff', 'We would like you to do it', 'Not decided yet'], hint: 'A sold car left on the website loses trust, so one person should own this job.' },
      { name: 'domain', short: 'Web address', ask: 'Do you own a web address, such as plot13autos.com?', hint: 'If yes, write it and who registered it for you. If no, write the one you would like.' },
      { name: 'mailbox', short: 'Business email needed', ask: 'Do you need email addresses at your own web address?', one: true, pick: ['Yes', 'We already have them', 'No', 'Not sure'] },
      { name: 'date', short: 'Date needed', ask: 'When would you like it ready?', hint: 'Tell us about any event or shipment it should be ready for.' },
      { name: 'budget', short: 'Budget', ask: 'What budget do you have in mind?', hint: 'A rough range in naira is fine. It helps us suggest what fits.' },
      { name: 'approve', short: 'Who approves the design', ask: 'Who gives the final approval?', need: true, hint: 'One name, so decisions are quick.' },
      { name: 'else', short: 'Anything else', ask: 'Is there anything else we should know?', long: true }
    ] }
  ]
};
