document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 9: Data Science and Data Gathering - 100 Questions
        {"question": "What is data?", "urdu_question": "ڈیٹا کیا ہے؟", "options": ["Processed information", "Raw facts gathered about things", "A collection of numbers only", "A list of observed events"], "answer": "Raw facts gathered about things"},
        {"question": "Which of the following is an example of qualitative data?", "urdu_question": "درج ذیل میں سے کون سا معیاری ڈیٹا کی مثال ہے؟", "options": ["Temperature readings", "Number of students", "Favourite ice cream flavours", "Test scores out of 100"], "answer": "Favourite ice cream flavours"},
        {"question": "What type of data involves distinct, separate values that are countable?", "urdu_question": "کس قسم کے ڈیٹا میں الگ، علیحدہ قدریں شامل ہوتی ہیں جو قابل شمار ہیں؟", "options": ["Nominal Data", "Ordinal Data", "Discrete Data", "Continuous Data"], "answer": "Discrete Data"},
        {"question": "What is an example of continuous data?", "urdu_question": "مسلسل ڈیٹا کی مثال کیا ہے؟", "options": ["Number of cars in a parking lot", "Height of students in centimetres", "Types of fruits", "Shirt sizes (small, medium, large)"], "answer": "Height of students in centimetres"},
        {"question": "What type of data is used to categorize items without implying any order?", "urdu_question": "کون سی قسم کا ڈیٹا اشیاء کو بغیر کسی ترتیب کے درجہ بندی کرنے کے لیے استعمال کیا جاتا ہے؟", "options": ["Ordinal Data", "Discrete Data", "Nominal Data", "Continuous Data"], "answer": "Nominal Data"},
        {"question": "How can you organize data to make it easier to analyze?", "urdu_question": "آپ تجزیہ کو آسان بنانے کے لیے ڈیٹا کو کیسے منظم کر سکتے ہیں؟", "options": ["By writing it in long paragraphs", "By creating tables, charts, and graphs", "By storing it in random files", "By keeping it in a messy notebook"], "answer": "By creating tables, charts, and graphs"},
        {"question": "Which tool can be used to create surveys online?", "urdu_question": "آن لائن سروے بنانے کے لیے کون سا ٹول استعمال کیا جا سکتا ہے؟", "options": ["Microsoft Word", "Google Forms", "Excel Spreadsheets", "Adobe Photoshop"], "answer": "Google Forms"},
        {"question": "What is the main purpose of data collection?", "urdu_question": "ڈیٹا اکٹھا کرنے کا بنیادی مقصد کیا ہے؟", "options": ["To create random numbers", "To gather information to answer questions or make decisions", "To delete old data", "To format text documents"], "answer": "To gather information to answer questions or make decisions"},
        {"question": "What is the primary purpose of data visualization?", "urdu_question": "ڈیٹا ویژولائزیشن کا بنیادی مقصد کیا ہے؟", "options": ["To generate random numbers", "To convert text into data", "To make data easier to understand by turning it into pictures", "To hide complex data"], "answer": "To make data easier to understand by turning it into pictures"},
        {"question": "Which tool is specifically designed for creating detailed and interactive visualizations?", "urdu_question": "کون سا ٹول خاص طور پر تفصیلی اور انٹرایکٹو ویژولائزیشن بنانے کے لیے ڈیزائن کیا گیا ہے؟", "options": ["Microsoft Excel", "Google Sheets", "Tableau", "PowerPoint"], "answer": "Tableau"},
        {"question": "What is the first step in the data science workflow?", "urdu_question": "ڈیٹا سائنس کے ورک فلو میں پہلا قدم کیا ہے؟", "options": ["Data Cleaning", "Data Analysis", "Data Collection", "Problem Identification"], "answer": "Problem Identification"},
        {"question": "What does the 'Volume' characteristic of Big Data refer to?", "urdu_question": "بگ ڈیٹا کی 'حجم' کی خصوصیت سے کیا مراد ہے؟", "options": ["The speed at which data is generated", "The different forms data can take", "The sheer amount of data being collected", "The way data is processed"], "answer": "The sheer amount of data being collected"},
        {"question": "What is an outlier in a dataset?", "urdu_question": "ڈیٹا سیٹ میں آؤٹ لائر کیا ہے؟", "options": ["The most frequent value", "The average of all values", "An unusual or extreme value that doesn't fit the pattern", "The middle value when all values are arranged in order"], "answer": "An unusual or extreme value that doesn't fit the pattern"},
        {"question": "What does data encryption do?", "urdu_question": "ڈیٹا انکرپشن کیا کرتی ہے؟", "options": ["It converts data into a code to prevent unauthorized access", "It makes data available to everyone online", "It automatically deletes old data", "It speeds up internet connection"], "answer": "It converts data into a code to prevent unauthorized access"},
        {"question": "Data representing categories with a meaningful order is called:", "urdu_question": "ایک بامعنی ترتیب کے ساتھ زمروں کی نمائندگی کرنے والے ڈیٹا کو کیا کہا جاتا ہے؟", "options": ["Nominal Data", "Ordinal Data", "Discrete Data", "Continuous Data"], "answer": "Ordinal Data"},
        {"question": "Which of these is quantitative data?", "urdu_question": "ان میں سے کون سا مقداری ڈیٹا ہے؟", "options": ["Eye color", "Student's name", "Student's height", "Favorite subject"], "answer": "Student's height"},
        {"question": "A survey asking for satisfaction ratings (satisfied, neutral, unsatisfied) collects what type of data?", "urdu_question": "اطمینان کی درجہ بندی (مطمئن، غیر جانبدار، غیر مطمئن) پوچھنے والا ایک سروے کس قسم کا ڈیٹا اکٹھا کرتا ہے؟", "options": ["Nominal", "Ordinal", "Discrete", "Continuous"], "answer": "Ordinal"},
        {"question": "The number of emails you receive per day is an example of:", "urdu_question": "آپ کو روزانہ موصول ہونے والی ای میلز کی تعداد کس کی مثال ہے؟", "options": ["Nominal Data", "Ordinal Data", "Discrete Data", "Continuous Data"], "answer": "Discrete Data"},
        {"question": "What does data integration involve?", "urdu_question": "ڈیٹا انٹیگریشن میں کیا شامل ہے؟", "options": ["Collecting data from a single source", "Combining information from different sources", "Deleting old data", "Visualizing data"], "answer": "Combining information from different sources"},
        {"question": "Data that is organized in rows and columns, like in a spreadsheet, is called:", "urdu_question": "وہ ڈیٹا جو قطاروں اور کالموں میں منظم ہوتا ہے، جیسے اسپریڈشیٹ میں، کیا کہلاتا ہے؟", "options": ["Unstructured Data", "Raw Data", "Structured Data", "Qualitative Data"], "answer": "Structured Data"},
        {"question": "Emails, social media posts, and videos are examples of:", "urdu_question": "ای میلز، سوشل میڈیا پوسٹس، اور ویڈیوز کس کی مثالیں ہیں؟", "options": ["Structured Data", "Unstructured Data", "Nominal Data", "Quantitative Data"], "answer": "Unstructured Data"},
        {"question": "Which data storage technology is like a digital filing cabinet for structured data?", "urdu_question": "کون سی ڈیٹا اسٹوریج ٹیکنالوجی منظم ڈیٹا کے لیے ڈیجیٹل فائلنگ کیبنٹ کی طرح ہے؟", "options": ["Spreadsheets", "Databases", "Data Warehouses", "NoSQL"], "answer": "Databases"},
        {"question": "NoSQL stands for:", "urdu_question": "NoSQL کا کیا مطلب ہے؟", "options": ["No Structured Query Language", "Not Only SQL", "No Sequential Queries", "New Online SQL"], "answer": "Not Only SQL"},
        {"question": "The process of cleaning and organizing data before analysis is called:", "urdu_question": "تجزیہ سے پہلے ڈیٹا کو صاف اور منظم کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Data Visualization", "Data Collection", "Data Pre-processing", "Data Mining"], "answer": "Data Pre-processing"},
        {"question": "Which measure of central tendency is the 'average' of all values?", "urdu_question": "مرکزی رجحان کا کون سا پیمانہ تمام قدروں کا 'اوسط' ہے؟", "options": ["Mean", "Median", "Mode", "Range"], "answer": "Mean"},
        {"question": "What is the middle value in an ordered set of data called?", "urdu_question": "ڈیٹا کے ایک ترتیب شدہ سیٹ میں درمیانی قدر کو کیا کہا جاتا ہے؟", "options": ["Mean", "Median", "Mode", "Range"], "answer": "Median"},
        {"question": "The value that appears most frequently in a dataset is the:", "urdu_question": "ڈیٹا سیٹ میں سب سے زیادہ کثرت سے ظاہر ہونے والی قدر کیا ہے؟", "options": ["Mean", "Median", "Mode", "Range"], "answer": "Mode"},
        {"question": "The difference between the highest and lowest values in a dataset is the:", "urdu_question": "ڈیٹا سیٹ میں سب سے زیادہ اور سب سے کم قدروں کے درمیان فرق کیا ہے؟", "options": ["Variance", "Standard Deviation", "Range", "Median"], "answer": "Range"},
        {"question": "Which analysis deals with non-numeric data like text and images?", "urdu_question": "کون سا تجزیہ غیر عددی ڈیٹا جیسے متن اور تصاویر سے متعلق ہے؟", "options": ["Quantitative Analysis", "Qualitative Analysis", "Statistical Analysis", "Predictive Analysis"], "answer": "Qualitative Analysis"},
        {"question": "Using cloud storage like Google Drive to save files online allows for:", "urdu_question": "آن لائن فائلیں محفوظ کرنے کے لیے گوگل ڈرائیو جیسے کلاؤڈ اسٹوریج کا استعمال کس کی اجازت دیتا ہے؟", "options": ["Faster processing", "Remote Access", "Better graphics", "Offline analysis"], "answer": "Remote Access"},
        {"question": "What is the 'Velocity' characteristic of Big Data?", "urdu_question": "بگ ڈیٹا کی 'رفتار' کی خصوصیت کیا ہے؟", "options": ["The amount of data", "The different types of data", "The speed at which data is generated", "The accuracy of data"], "answer": "The speed at which data is generated"},
        {"question": "Which of these is an application of Big Data in healthcare?", "urdu_question": "صحت کی دیکھ بھال میں بگ ڈیٹا کا اطلاق کون سا ہے؟", "options": ["Online shopping recommendations", "Predicting disease outbreaks", "Optimizing travel routes", "Detecting bank fraud"], "answer": "Predicting disease outbreaks"},
        {"question": "Which programming language is popular in data science for its libraries like Pandas and Matplotlib?", "urdu_question": "کون سی پروگرامنگ زبان ڈیٹا سائنس میں پانڈاس اور میٹ پلاٹ لب جیسی لائبریریوں کے لیے مقبول ہے؟", "options": ["Java", "C++", "Python", "R"], "answer": "Python"},
        {"question": "SQL is a language used to:", "urdu_question": "SQL ایک زبان ہے جو کس لیے استعمال ہوتی ہے؟", "options": ["Style web pages", "Create data visualizations", "Manage and query databases", "Build predictive models"], "answer": "Manage and query databases"},
        {"question": "Forecasting future events based on historical data is called:", "urdu_question": "تاریخی ڈیٹا کی بنیاد پر مستقبل کے واقعات کی پیشن گوئی کرنا کیا کہلاتا ہے؟", "options": ["Graph Analytics", "Data Cleaning", "Predictive Modelling", "Data Visualization"], "answer": "Predictive Modelling"},
        {"question": "The human brain processes visuals ____ times faster than text.", "urdu_question": "انسانی دماغ بصری مواد کو متن سے ____ گنا تیزی سے پروسیس کرتا ہے۔", "options": ["60", "600", "6,000", "60,000"], "answer": "60,000"},
        {"question": "A list of student names is what type of data?", "urdu_question": "طلباء کے ناموں کی فہرست کس قسم کا ڈیٹا ہے؟", "options": ["Nominal", "Ordinal", "Discrete", "Continuous"], "answer": "Nominal"},
        {"question": "The first step of data integration is to:", "urdu_question": "ڈیٹا انٹیگریشن کا پہلا قدم کیا ہے؟", "options": ["Visualize the data", "Organize saved information into one place", "Analyze the data", "Share the findings"], "answer": "Organize saved information into one place"},
        {"question": "Which storage technology is best for handling unstructured data like social media posts?", "urdu_question": "سوشل میڈیا پوسٹس جیسے غیر منظم ڈیٹا کو سنبھالنے کے لیے کون سی اسٹوریج ٹیکنالوجی بہترین ہے؟", "options": ["Spreadsheets", "Traditional Databases", "Data Warehouses", "NoSQL Databases"], "answer": "NoSQL Databases"},
        {"question": "Identifying that a student's test score is '105' out of 100 is part of:", "urdu_question": "یہ شناخت کرنا کہ ایک طالب علم کا ٹیسٹ اسکور 100 میں سے '105' ہے، کس کا حصہ ہے؟", "options": ["Data Cleaning", "Data Validation", "Identifying Errors", "All of the above"], "answer": "All of the above"},
        {"question": "Standard deviation is a measure of:", "urdu_question": "معیاری انحراف کس چیز کا پیمانہ ہے؟", "options": ["Central Tendency", "Spread or Dispersion", "Frequency", "Correlation"], "answer": "Spread or Dispersion"},
        {"question": "The process of multiple people working together on a document online is called:", "urdu_question": "متعدد لوگوں کا ایک ساتھ آن لائن ایک دستاویز پر کام کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Remote Access", "Data Backup", "Collaborative Authoring", "Cloud Computing"], "answer": "Collaborative Authoring"},
        {"question": "Data science is an interdisciplinary field that combines computer science, business knowledge, and:", "urdu_question": "ڈیٹا سائنس ایک بین الضابطہ شعبہ ہے جو کمپیوٹر سائنس، کاروباری علم، اور ____ کو یکجا کرتا ہے۔", "options": ["History", "Art", "Mathematics and Statistics", "Literature"], "answer": "Mathematics and Statistics"},
        {"question": "The 'Variety' in Big Data refers to:", "urdu_question": "بگ ڈیٹا میں 'تنوع' سے کیا مراد ہے؟", "options": ["The speed of data generation", "The large amount of data", "The different forms of data (text, image, video)", "The value of data"], "answer": "The different forms of data (text, image, video)"},
        {"question": "What is the final step in the data science workflow presented in the chapter?", "urdu_question": "باب میں پیش کردہ ڈیٹا سائنس ورک فلو میں آخری قدم کیا ہے؟", "options": ["Data Analysis", "Data Interpretation", "Data Visualization", "Data Cleaning"], "answer": "Data Visualization"},
        {"question": "A pie chart is best used for visualizing which type of data?", "urdu_question": "پائی چارٹ کس قسم کے ڈیٹا کو دیکھنے کے لیے بہترین استعمال ہوتا ہے؟", "options": ["Continuous", "Discrete", "Nominal", "Ordinal"], "answer": "Nominal"},
        {"question": "What does a 'bias' in data mean?", "urdu_question": "ڈیٹا میں 'تعصب' کا کیا مطلب ہے؟", "options": ["An error in a single value", "A missing value", "A distortion that affects data accuracy", "An outlier"], "answer": "A distortion that affects data accuracy"},
        {"question": "Which of these is a data collection method?", "urdu_question": "ان میں سے کون سا ڈیٹا اکٹھا کرنے کا ایک طریقہ ہے؟", "options": ["Data Cleaning", "Interviews", "Data Visualization", "Data Storage"], "answer": "Interviews"},
        {"question": "MongoDB and Cassandra are examples of which type of database?", "urdu_question": "مونگو ڈی بی اور کیسینڈرا کس قسم کے ڈیٹا بیس کی مثالیں ہیں؟", "options": ["Relational", "SQL", "NoSQL", "Spreadsheet"], "answer": "NoSQL"},
        {"question": "The median is a better measure of center than the mean when the data has:", "urdu_question": "جب ڈیٹا میں ____ ہوں تو میڈین مرکز کا اوسط سے بہتر پیمانہ ہے۔", "options": ["No variation", "A small range", "Many outliers", "A clear mode"], "answer": "Many outliers"},
        {"question": "Which activity is part of data pre-processing?", "urdu_question": "کون سی سرگرمی ڈیٹا پری پروسیسنگ کا حصہ ہے؟", "options": ["Creating a chart", "Handling missing data", "Writing a report", "Making predictions"], "answer": "Handling missing data"},
        {"question": "What is the primary purpose of a data warehouse?", "urdu_question": "ڈیٹا ویئر ہاؤس کا بنیادی مقصد کیا ہے؟", "options": ["Simple data entry", "Storing and analyzing large amounts of data from various sources", "Handling unstructured data only", "Creating online surveys"], "answer": "Storing and analyzing large amounts of data from various sources"},
        {"question": "Which data type is also known as categorical data?", "urdu_question": "کون سی ڈیٹا قسم کو زمرہ دار ڈیٹا بھی کہا جاتا ہے؟", "options": ["Quantitative", "Qualitative", "Continuous", "Discrete"], "answer": "Qualitative"},
        {"question": "The process of gathering and measuring information on targeted variables is:", "urdu_question": "ھدف شدہ متغیرات پر معلومات کو جمع کرنے اور پیمائش کرنے کا عمل کیا ہے؟", "options": ["Data Analysis", "Data Collection", "Data Storage", "Data Science"], "answer": "Data Collection"},
        {"question": "Which tool would a data scientist use for statistical analysis and visualization, known for its powerful packages?", "urdu_question": "ایک ڈیٹا سائنسدان شماریاتی تجزیہ اور ویژولائزیشن کے لیے کون سا ٹول استعمال کرے گا، جو اپنے طاقتور پیکجوں کے لیے جانا جاتا ہے؟", "options": ["Excel", "Python", "R", "SQL"], "answer": "R"},
        {"question": "Making a copy of your important files to prevent data loss is called a:", "urdu_question": "ڈیٹا کے نقصان کو روکنے کے لیے اپنی اہم فائلوں کی کاپی بنانا کیا کہلاتا ہے؟", "options": ["Data Warehouse", "Data Backup", "Cloud Storage", "Remote Access"], "answer": "Data Backup"},
        {"question": "In the data science workflow, what comes immediately after Data Collection?", "urdu_question": "ڈیٹا سائنس ورک فلو میں، ڈیٹا اکٹھا کرنے کے فوراً بعد کیا آتا ہے؟", "options": ["Data Analysis", "Problem Identification", "Data Cleaning", "Data Visualization"], "answer": "Data Cleaning"},
        {"question": "Line graphs are commonly used to visualize which type of data?", "urdu_question": "لائن گراف عام طور پر کس قسم کے ڈیٹا کو دیکھنے کے لیے استعمال کیے جاتے ہیں؟", "options": ["Nominal", "Ordinal", "Discrete", "Continuous"], "answer": "Continuous"},
        {"question": "What is Thematic Analysis?", "urdu_question": "موضوعاتی تجزیہ کیا ہے؟", "options": ["Counting specific words in a text", "Identifying and interpreting themes or patterns in qualitative data", "Calculating the average of a dataset", "Finding the range of values"], "answer": "Identifying and interpreting themes or patterns in qualitative data"},
        {"question": "Why is organizing data important?", "urdu_question": "ڈیٹا کو منظم کرنا کیوں ضروری ہے؟", "options": ["It makes data harder to read", "It saves time and improves clarity", "It increases storage space", "It is only for qualitative data"], "answer": "It saves time and improves clarity"},
        {"question": "Which of these is NOT one of the Three Vs of Big Data?", "urdu_question": "ان میں سے کون سا بگ ڈیٹا کے تین V میں سے ایک نہیں ہے؟", "options": ["Volume", "Velocity", "Value", "Variety"], "answer": "Value"},
        {"question": "A key ethical practice in data handling is ensuring:", "urdu_question": "ڈیٹا ہینڈلنگ میں ایک اہم اخلاقی عمل یقینی بنانا ہے:", "options": ["Data is collected without permission", "Data privacy and confidentiality", "Data is sold to the highest bidder", "Data is never deleted"], "answer": "Data privacy and confidentiality"},
        {"question": "Using past sales data to predict future sales is an application of:", "urdu_question": "مستقبل کی فروخت کی پیشن گوئی کے لیے ماضی کے سیلز ڈیٹا کا استعمال کس کا اطلاق ہے؟", "options": ["Data Cleaning", "Data Visualization", "Predictive Modelling", "Data Storage"], "answer": "Predictive Modelling"},
        {"question": "What is the primary characteristic of discrete data?", "urdu_question": "متفرد ڈیٹا کی بنیادی خصوصیت کیا ہے؟", "options": ["It can take any value in a range", "It is non-numeric", "It consists of distinct, countable values", "It has a meaningful order"], "answer": "It consists of distinct, countable values"},
        {"question": "Which of these is a tool for data collection?", "urdu_question": "ان میں سے کون سا ڈیٹا اکٹھا کرنے کا ایک ٹول ہے؟", "options": ["Tableau", "Power BI", "SurveyMonkey", "Python"], "answer": "SurveyMonkey"},
        {"question": "What is the purpose of Data Validation?", "urdu_question": "ڈیٹا کی توثیق کا مقصد کیا ہے؟", "options": ["To make data more complex", "To check data for completeness and accuracy", "To collect new data", "To visualize data"], "answer": "To check data for completeness and accuracy"},
        {"question": "If a dataset has scores [10, 20, 30, 40, 50], what is the mean?", "urdu_question": "اگر ایک ڈیٹا سیٹ میں اسکورز [10, 20, 30, 40, 50] ہیں، تو اوسط کیا ہے؟", "options": ["20", "25", "30", "35"], "answer": "30"},
        {"question": "If a dataset has scores [10, 20, 30, 40, 50], what is the median?", "urdu_question": "اگر ایک ڈیٹا سیٹ میں اسکورز [10, 20, 30, 40, 50] ہیں، تو میڈین کیا ہے؟", "options": ["20", "25", "30", "35"], "answer": "30"},
        {"question": "If a dataset has scores [10, 20, 20, 30, 40], what is the mode?", "urdu_question": "اگر ایک ڈیٹا سیٹ میں اسکورز [10, 20, 20, 30, 40] ہیں، تو موڈ کیا ہے؟", "options": ["10", "20", "30", "40"], "answer": "20"},
        {"question": "If a dataset has scores [10, 20, 30, 40, 50], what is the range?", "urdu_question": "اگر ایک ڈیٹا سیٹ میں اسکورز [10, 20, 30, 40, 50] ہیں، تو رینج کیا ہے؟", "options": ["30", "40", "50", "60"], "answer": "40"},
        {"question": "What is the square root of the variance?", "urdu_question": "ویریئنس کا مربع جڑ کیا ہے؟", "options": ["Range", "Standard Deviation", "Mean", "Mode"], "answer": "Standard Deviation"},
        {"question": "The process of finding patterns in data is called:", "urdu_question": "ڈیٹا میں پیٹرن تلاش کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Data Storage", "Data Collection", "Data Analysis", "Data Entry"], "answer": "Data Analysis"},
        {"question": "What allows data scientists to work on the same project from different locations?", "urdu_question": "کون سی چیز ڈیٹا سائنسدانوں کو مختلف مقامات سے ایک ہی پروجیکٹ پر کام کرنے کی اجازت دیتی ہے؟", "options": ["Spreadsheets", "Collaborative tools and cloud storage", "Local databases", "Offline software"], "answer": "Collaborative tools and cloud storage"},
        {"question": "Which step in the data science workflow involves drawing conclusions from analysis?", "urdu_question": "ڈیٹا سائنس ورک فلو میں کون سا قدم تجزیہ سے نتائج اخذ کرنے پر مشتمل ہے؟", "options": ["Data Collection", "Data Cleaning", "Data Interpretation", "Data Visualization"], "answer": "Data Interpretation"},
        {"question": "A bar chart is suitable for comparing categories in which type of data?", "urdu_question": "بار چارٹ کس قسم کے ڈیٹا میں زمروں کا موازنہ کرنے کے لیے موزوں ہے؟", "options": ["Nominal", "Continuous", "Temporal", "Spatial"], "answer": "Nominal"},
        {"question": "Which of these is an example of a data visualization tool?", "urdu_question": "ان میں سے کون سا ڈیٹا ویژولائزیشن ٹول کی مثال ہے؟", "options": ["Google Forms", "Microsoft Power BI", "MongoDB", "Pandas"], "answer": "Microsoft Power BI"},
        {"question": "A list of car colors (red, blue, green) is what type of data?", "urdu_question": "کاروں کے رنگوں (سرخ، نیلا، سبز) کی فہرست کس قسم کا ڈیٹا ہے؟", "options": ["Ordinal", "Nominal", "Discrete", "Continuous"], "answer": "Nominal"},
        {"question": "What does data cleaning involve?", "urdu_question": "ڈیٹا کی صفائی میں کیا شامل ہے؟", "options": ["Collecting more data", "Removing errors and handling missing values", "Visualizing the data", "Storing the data"], "answer": "Removing errors and handling missing values"},
        {"question": "Which of the following describes quantitative data?", "urdu_question": "درج ذیل میں سے کون سا مقداری ڈیٹا کو بیان کرتا ہے؟", "options": ["It is described by words and labels", "It is numerical and can be measured", "It is always unstructured", "It cannot be analyzed"], "answer": "It is numerical and can be measured"},
        {"question": "Using a ruler to measure length collects what type of data?", "urdu_question": "لمبائی کی پیمائش کے لیے ایک حکمران کا استعمال کس قسم کا ڈیٹا اکٹھا کرتا ہے؟", "options": ["Nominal", "Ordinal", "Discrete", "Continuous"], "answer": "Continuous"},
        {"question": "What is the final goal of data science?", "urdu_question": "ڈیٹا سائنس کا حتمی مقصد کیا ہے؟", "options": ["To collect as much data as possible", "To turn raw data into useful insights and knowledge", "To create complex visualizations", "To store data securely"], "answer": "To turn raw data into useful insights and knowledge"},
        {"question": "What is the main challenge with unstructured data?", "urdu_question": "غیر منظم ڈیٹا کے ساتھ بنیادی چیلنج کیا ہے؟", "options": ["It is too small to be useful", "It is easy to store", "It is harder to organize and analyze", "It is always numerical"], "answer": "It is harder to organize and analyze"},
        {"question": "Graph analytics is a technique used to analyze:", "urdu_question": "گراف تجزیات ایک تکنیک ہے جو کس کا تجزیہ کرنے کے لیے استعمال ہوتی ہے؟", "options": ["Numerical trends over time", "Relationships and connections between data points", "Textual content for themes", "The central tendency of data"], "answer": "Relationships and connections between data points"},
        {"question": "Which of these is an ethical consideration in data collection?", "urdu_question": "ڈیٹا اکٹھا کرنے میں ان میں سے کون سا ایک اخلاقی پہلو ہے؟", "options": ["Collecting as much data as possible", "Getting informed consent from individuals", "Sharing data without permission", "Ignoring data security"], "answer": "Getting informed consent from individuals"},
        {"question": "An online questionnaire is a tool for which data collection method?", "urdu_question": "ایک آن لائن سوالنامہ کس ڈیٹا اکٹھا کرنے کے طریقہ کار کے لیے ایک ٹول ہے؟", "options": ["Observation", "Interview", "Survey", "Experiment"], "answer": "Survey"},
        {"question": "Which measure of spread is calculated by taking the square root of the variance?", "urdu_question": "پھیلاؤ کا کون سا پیمانہ ویریئنس کا مربع جڑ لے کر شمار کیا جاتا ہے؟", "options": ["Range", "Interquartile Range", "Standard Deviation", "Mode"], "answer": "Standard Deviation"},
        {"question": "What is the role of a data analyst?", "urdu_question": "ڈیٹا تجزیہ کار کا کردار کیا ہے؟", "options": ["To design databases", "To examine data to find trends and draw conclusions", "To write software", "To create hardware"], "answer": "To examine data to find trends and draw conclusions"},
        {"question": "Big data is often characterized by the 'Three Vs'. What are they?", "urdu_question": "بگ ڈیٹا کو اکثر 'تین V' سے پہچانا جاتا ہے۔ وہ کیا ہیں؟", "options": ["Volume, Velocity, and Variety", "Value, Vision, and Virtue", "Visuals, Variables, and Validation", "Volume, Validation, and Value"], "answer": "Volume, Velocity, and Variety"},
        {"question": "Which of these technologies is essential for remote access to files?", "urdu_question": "فائلوں تک دور دراز رسائی کے لیے ان میں سے کون سی ٹیکنالوجی ضروری ہے؟", "options": ["Local hard drive", "Spreadsheet software", "Cloud storage", "A powerful CPU"], "answer": "Cloud storage"},
        {"question": "What is the primary function of a database management system (DBMS)?", "urdu_question": "ڈیٹا بیس مینجمنٹ سسٹم (DBMS) کا بنیادی کام کیا ہے؟", "options": ["To create charts", "To write documents", "To store, retrieve, and manage data in a database", "To analyze social media data"], "answer": "To store, retrieve, and manage data in a database"},
        {"question": "Predicting which products a customer might buy next is an example of:", "urdu_question": "یہ پیش گوئی کرنا کہ ایک گاہک آگے کون سی مصنوعات خرید سکتا ہے، کس کی مثال ہے؟", "options": ["Data Visualization", "Data Cleaning", "Data Collection", "Predictive Analytics"], "answer": "Predictive Analytics"},
        {"question": "Which of the following is NOT a benefit of organizing data?", "urdu_question": "درج ذیل میں سے کون سا ڈیٹا کو منظم کرنے کا فائدہ نہیں ہے؟", "options": ["Saves time", "Improves clarity", "Reduces errors", "Increases data volume"], "answer": "Increases data volume"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function validateForm() {
        const isNameValid = nameEntry.value.trim() !== '';
        const isDetailValid = detailEntry.value.trim() !== '';
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // UPDATED: Set Chapter 9 titles
        document.querySelector('.subtitle').textContent = 'Chapter 9: Data Science and Data Gathering';
        document.querySelector('.quiz-title').textContent = 'Chapter 9 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        // UPDATED: Set Chapter 9 title
        document.querySelector('.subtitle').textContent = 'Chapter 9: Data Science and Data Gathering';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        // UPDATED: Set Chapter 9 title for print
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 9: Data Science and Data Gathering\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch9_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach(record => {
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                item.textContent = `${record.name} - ${record.phone}`;
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // Event Listeners
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});