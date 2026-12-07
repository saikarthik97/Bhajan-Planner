/*
{
  name: "",
  day: "Thursday",
  dateSung: "2026-02-12",
  startTime: "",
  gender: "M",   // M = gents (incl. gents duets), F = ladies (incl. ladies duets)
  singer: ''
},
*/

const thursdayBhajansRawData = [
  // 1st Jan 2026 - Audio: audios/01st Jan 2026.mp3
  {
    name: "Jai Ganesh (3) Deva",
    shruthi: { gents: "5P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "0:24",
    gender: "M",
    singer: 'Eshwar'
  },
  {
    name: "Man Ek Baar Hari Bol",
    shruthi: { gents: "5P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "3:56",
    gender: "F",
    singer: 'Sunitha'
  },
  {
    name: "Premaswaroopini Janani Maa",
    shruthi: { gents: "2P", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "7:58",
    gender: "M",
    singer: 'A.Srinivas'
  },
  {
    name: "Shiva Shambho(2) Shiva Shambho Mahadeva",
    shruthi: { gents: "2P", ladies: "5½P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "12:45",
    gender: "F",
    singer: 'Sai Sri & Sai Harshitha'
  },
  {
    name: "Radhe(3) Radhe Govinda",
    shruthi: { gents: "4P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "17:07",
    gender: "M",
    singer: 'Venu'
  },
  {
    name: "Govinda Nam Bhajo Gopala Naam Bhajo",
    shruthi: { ladies: "6½P " },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "20:44",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Raghuvamsa dhama Rama Ranaranga bheema Rama",
    shruthi: { gents: "2½P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "23:22",
    gender: "M",
    singer: 'Shantha Krishna'
  },
  {
    name: "Sarva Dharma Swaroopa Sai",
    shruthi: { gents: "5P", ladies: "2½P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "28:52",
    gender: "F",
    singer: 'Chandini & Harshitha'
  },
  {
    name: "Mana Bangaru Parti Baba",
    shruthi: { gents: "2P", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "33:15",
    gender: "M",
    singer: 'Sridhar'
  },
  {
    name: "Sai Namame Brahmanandam",
    shruthi: { gents: "5P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "35:40",
    gender: "F",
    singer: 'Sunitha'
  },
  {
    name: "Shankara (2) Sadashiva",
    shruthi: { gents: "6P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "38:46",
    gender: "M",
    singer: 'Ramakrishna'
  },
  {
    name: "Nanda Kishora Narayana",
    shruthi: { gents: "6P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "41:10",
    gender: "F",
    singer: 'Chandini, Sai Harshitha & Harshitha'
  },
  {
    name: "Yadukula Nandana Sri Hari Madhava",
    shruthi: { gents: "1P", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "43:40",
    gender: "M",
    singer: 'Eshwar'
  },
  {
    name: "Vittala Vittala Hari Vittala",
    shruthi: { gents: "6P", ladies: "3P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "45:32",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Anandame Sai Bhajana",
    shruthi: { gents: "7P", ladies: "4P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "48:01",
    gender: "M",
    singer: 'Abhishek'
  },
  {
    name: "Ram(3) parama Sumangala Ram",
    shruthi: { gents: "2½P", ladies: "5½P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "51:33",
    gender: "M",
    singer: 'Venu'
  },
  {
    name: "Sri Anjaneyam Bhaje Prasannanjaneyam Bhaje",
    shruthi: { gents: "2P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "53:40",
    gender: "M",
    singer: 'Shantha Krishna'
  },
  {
    name: "Sai Prem Dey Shanti Dey",
    shruthi: { gents: "4½P", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-01-01",
    startTime: "58:30",
    gender: "M",
    singer: 'A.Srinivas'
  },
  //8th jan 2026
  {
    name: "Gajanana Gajanana (2) Prathama",
    shruthi: { gents: "1½P", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "0:01",
    gender: "F",
    singer: 'Vathsalya & Sai Shruthi'
  },
  {
    name: "Guru Paada Vandana ShataVandana",
    shruthi: { gents: "3P", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "0:28",
    gender: "M",
    singer: 'A.Srinivas'
  },
  {
    name: "Sangeeta Vani Veena Paani",
    shruthi: { gents: "4½P", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "4:02",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Eko Bramha Swaroopa",
    shruthi: { gents: "1P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: '6:49',
    gender: "M",
    singer: 'Shantha Krishna'
  },
  {
    name: "Ayodhya Vihari Sri Rama(2)",
    shruthi: { gents: "2½P", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "11:46",
    gender: "F",
    singer: 'Vathsalya & Sai Shruthi'

  },
  {
    name: "Chittha Raja Chitta Raja",
    shruthi: { gents: "5½P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "16:12",
    gender: "M",
    singer: 'Sai Karthik'
  },
  {
    name: "Bhajaranga Hare Vittala",
    shruthi: { gents: "2½P", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "20:27",
    gender: "F",
    singer: 'Chandini & Praneetha'
  },
  {
    name: "Bolo Bolo Sabmil Bolo Om Namah Shivaya",
    shruthi: { gents: "1½P", ladies: "5½P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "23:36",
    gender: "M",
    singer: 'Eshwar'
  },
  {
    name: "Shiva(2) Shambho Tandava Priyakara",
    shruthi: { gents: "4½P", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "27:42",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Govinda Murari Gopala Murari",
    shruthi: { gents: "1½P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "30:17",
    gender: "M",
    singer: 'Abhishek'
  },
  {
    name: "Satya Narayana Govinda Madhava",
    shruthi: { gents: "3P", ladies: "5½P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "34:12",
    gender: "F",
    singer: 'Chandini & Praneetha'
  },
  {
    name: "Sai Ghanashyam (2)",
    shruthi: { gents: "1P", ladies: "4P" },
    day: "Thursday",
    dateSung: "2026-01-08",
    startTime: "38:00",
    gender: "M",
    singer: 'Ramakrishna'
  },
  //22nd Jan 2026
  {
    name: "Vande Uma Nandanam Gajananam",
    shruthi: { gents: "2P", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "00:00",
    gender: "F",
    singer: 'Vathsalya & Chandini'
  },
  {
    name: "Sri Charanam Sai Charanam",
    shruthi: { gents: "7P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "2:17",
    gender: "M",
    singer: 'Shantha Krishna'
  },
  {
    name: "Jai(2) Bhavani Maa Ambe Bhavani Maa",
    shruthi: { gents: "2P", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "5:52",
    gender: "F",
    singer: 'Yoshitha & Vani'
  },
  {
    name: "Madhusudana Hey Muralidhara",
    shruthi: { gents: "2P", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "8:34",
    gender: "M",
    singer: 'Ramakrishna'
  },
  {
    name: "Sriram Jayaram Jaya(2) Ram",
    shruthi: { ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "12:51",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Aruna Chala Shiva (3) Arunashiva",
    shruthi: { gents: "2P", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "16:10",
    gender: "M",
    singer: 'Sai Karthik'
  },
  {
    name: "Govinda Hare Gopala Hare Hey Gopi Gopa Bala",
    shruthi: { gents: "6P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "22:03",
    gender: "F",
    singer: 'Yoshitha & Vani'
  },
  {
    name: "Jaya Kailashapathe Shiva Shankara",
    shruthi: { gents: "2P", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "26:21",
    gender: "M",
    singer: 'Abhishek'
  },
  {
    name: "Aatma Jyothi Namo Paramatma Jyothi Namo",
    shruthi: { gents: "6P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "32:02",
    gender: "F",
    singer: 'Chamundeshwari'
  },
  {
    name: "Hare Murare Sairam Hare Murare Ram",
    shruthi: { gents: "6½P", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "35:24",
    gender: "M",
    singer: 'A.Srinivas'
  },
  {
    name: "Bhajore Sada Bhajo Ramakrishna Govinda",
    shruthi: { gents: "1P", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "39:01",
    gender: "F",
    singer: 'Vathsalya & Chandini'
  },
  {
    name: "Bhaja Ranga Hare Vittala",
    shruthi: { gents: "3P", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-01-22",
    startTime: "41:12",
    gender: "M",
    singer: 'Charan'
  },
  //5th Feb 2026
  {
    name: "Gajavadana Gananatha Gajavadana Vinayaka",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "0:01",
    gender: "F",
    singer: 'Chandini'
  },
  {
    name: "Narayan(2) Bhajamana Narayan",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "3:36",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Jai (2) Janani Sai Janani Ambe Bhavani Maa",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "7:29",
    gender: "M",
    singer: 'Abhishek'
  },
  {
    name: "Govinda Rama Jai(2) Gopala Rama",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "12:52",
    gender: "F",
    singer: 'Chandini'
  },
  {
    name: "Panduranga Vittala Jai Pandarinatha Vittala",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "15:38",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Lingodhbhavakara Lingeshwara",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "19:08",
    gender: "M",
    singer: 'Ramakrishna'
  },
  {
    name: "Ramakrishna Tumaho Jayaram Jayaram",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "20:58",
    gender: "M",
    singer: 'Abhishek'
  },
  {
    name: "Hey Sai Jagannatha",
    day: "Thursday",
    dateSung: "2026-02-05",
    startTime: "25:34",
    gender: "F",
    singer: 'Chandini'
  },
  //12th Feb 2026
  {
    name: "Matanga Vadana Maam palaya",
    shruthi: { gents: "", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "0:01",
    gender: "F",
    singer: 'Chandini & Vathsalya'
  },
  {
    name: "Jaya Guru(2) Sairam",
    shruthi: { gents: "2P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "2:32",
    gender: "M",
    singer: 'Ramakrishna'
  },
  {
    name: "Durga Amba Bhavani Jai (2)",
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "6:02",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Rama Chandra Sriram",
    shruthi: { gents: "3P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "9:02",
    gender: "M",
    singer: 'A.Srinivas'
  },
  {
    name: "Rahiman(2) Ram Rahim",
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "14:01",
    gender: "F",
    singer: 'Vani & Yoshitha'
  },
  {
    name: "Murali Manohara Shyama Murari",
    shruthi: { gents: "4P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "17:22",
    gender: "M",
    singer: 'Sai Karthik'
  },
  {
    name: "Deena Bandho Vittala Jai",
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "21:24",
    gender: "F",
    singer: 'Praneetha & Vani'
  },
  {
    name: "Hara Hara Shankara Sai",
    shruthi: { gents: "2P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "25:46",
    gender: "M",
    singer: 'Shantha Krishna'
  },
  {
    name: "Sri Rama Jaya Rama Jaya(2) Ram",
    shruthi: { gents: "", ladies: "4P" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "29:22",
    gender: "F",
    singer: 'Chandini & Vathsalya'
  },
  {
    name: "Hari (6) Bolo",
    shruthi: { gents: "3P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "31:44",
    gender: "M",
    singer: 'Abhishek'
  },
  {
    name: "Narayana Hari(2) Narayana Veda Parayana",
    shruthi: { gents: "7P", ladies: "4P" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "35:12",
    gender: "F",
    singer: 'Praneetha, Vani & Yoshitha'
  },
  {
    name: "Jai(3) Manamohana Jai(3) Madhusudana",
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "37:42",
    gender: "M",
    singer: 'Eshwar'
  },
  {
    name: "Bhashma Vibhushitha Bhavani Shankara",
    shruthi: { gents: "7P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-02-12",
    startTime: "39:53",
    gender: "M",
    singer: 'Ramakrishna'
  },
  // 5th March 2026
  {
    name: "Jai Ganesh (3) Deva",
    shruthi: { gents: "7P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "0:01",
    gender: "M",
    singer: 'Eshwar',
  },
  {
    name: "Gurudeva Priyadeva Saideva Dayamaya",
    shruthi: { gents: "2½P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "3:52",
    gender: "M",
    singer: 'Sai Karthik'
  },
  {
    name: "Satyaswaroopini Maa",
    shruthi: { gents: "", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "9:36",
    gender: "F",
    singer: 'Vathsalya & Vani'
  },
  {
    name: "Ravikula Ranjana Ram Sri Rama",
    shruthi: { gents: "1P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "14:39",
    gender: "M",
    singer: 'Shantha Krishna'
  },
  {
    name: "Govinda Hare Gopala Hare ",
    shruthi: { gents: "2½P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "18:50",
    gender: "M",
    singer: 'Abhishek'
  },
  {
    name: "Krishna Krishna Govinda Narayana",
    shruthi: { ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "23:50",
    gender: "F",
    singer: 'Chandini & Harshitha'
  },
  {
    name: "Mahadeva Maheshwara",
    shruthi: { gents: "4P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "26:41",
    gender: "M",
    singer: 'A.Srinivas'
  },
  {
    name: "Aao Pyaare Nayan Hamare",
    shruthi: { gents: "7P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "33:02",
    gender: "M",
    singer: 'Santosh'
  },
  {
    name: "Rama(4) Rama Nama tarakam",
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "36:56",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Shanakra(2) Sadashiva",
    shruthi: { gents: "6P" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "39:40",
    gender: "M",
    singer: 'Ramakrishna'
  },
  {
    name: "Ramachandra Raghuveera Ramachandra Ranadheera",
    shruthi: { gents: "7P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-03-05",
    startTime: "41:58",
    gender: "M",
    singer: 'Abhishek'
  },
  //16th April
    {
    name: "Ganesha Sharanam Parama Pavanam",
    shruthi: { gents: "2P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "0:01",
    gender: "M",
    singer: 'A.Srinivas'
  },
  {
    name: "Jaya Guru(2) Sairam",
    shruthi: { gents: "", ladies: "5.5P" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "5:08",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
   {
    name: "Jagadeshwari Dayakaro Maa",
    shruthi: { gents: "4P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "8:34",
    gender: "M",
    singer: 'Eshwar'
  },
   {
    name: "Bala Gopala(2) Bala Gopala",
    shruthi: { gents: "", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "11:27",
    gender: "F",
    singer: 'Praneetha & Sai Sri'
  },
   {
    name: "Bhajare Rama Charan",
    shruthi: { gents: "1P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "17:06",
    gender: "M",
    singer: 'Santosh'
  },
   {
    name: "Allah Sai Allah Maula Sai Allah",
    shruthi: { gents: "", ladies: "1P" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "21:27",
    gender: "F",
    singer: 'Lavanya'
  },
   {
    name: "Vinati Suno Mere Sai Bhagawan",
    shruthi: { gents: "4P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "26:35",
    gender: "M",
    singer: 'Sai Karthik'
  },
   {
    name: "Shailaja Vallabha Shambho Shiva",
    shruthi: { gents: "", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "30:10",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
   {
    name: "Raksha Raksha Jagadeeshwara",
    shruthi: { gents: "5.5P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "33:20",
    gender: "M",
    singer: 'Ankit'
  },
   {
    name: "Bhajo Mathura Naam Niranthara",
    shruthi: { gents: "", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "35:22",
    gender: "F",
    singer: 'Praneetha & Sai Sri'
  },
   {
    name: "Padmanabha Narayana",
    shruthi: { gents: "1P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "38:24",
    gender: "M",
    singer: 'A.Srinivas'
  },
   {
    name: "Pavanasuta Hanuman ki Jai",
    shruthi: { gents: "", ladies: "6P" },
    day: "Thursday",
    dateSung: "2026-04-16",
    startTime: "40:53",
    gender: "F",
    singer: 'Lavanya'
  },
  // 14th May 2026
   {
    name: "Matanga Vadana Mampalaya",
    shruthi: { gents: "4P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "0:01",
    gender: "M",
    singer: 'Sai Karthik'
  },
   {
    name: "Guru Bhagawan Sairam",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "2:37",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
   {
    name: "Jai Jai Bhavani Maa",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "5:53",
    gender: "F",
    singer: 'Sunitha'
  },
   {
    name: "Ayodhya Vihari Sri Rama Rama Rama",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "8:35",
    gender: "F",
    singer: 'Yoshitha'
  },
   {
    name: "Man Me Mere Gopala Shyama Radhe Nandala",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "13:08",
    gender: "M",
    singer: 'Neeraj'
  },
   {
    name: "Jaya Jaya Rama Janaki Rama",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "18:07",
    gender: "F",
    singer: 'Chamundeshwari'
  },
   {
    name: "Hara Shiva Shankara Bholanath",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "21:25",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
   {
    name: "Bhajare Manasa Sairam",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "24:55",
    gender: "M",
    singer: 'Neeraj'
  },
   {
    name: "Sada Nirantara Hari Guna Gao",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "28:24",
    gender: "F",
    singer: 'Sunitha'
  },
   {
    name: "Sai Narayana Narayana",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "32:00",
    gender: "F",
    singer: 'Yoshitha'
  },
   {
    name: "Hari Hari Govinda Narayana",
    shruthi: { gents: "5.5P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "34:11",
    gender: "M",
    singer: 'Sai Karthik'
  },
   {
    name: "Rama Rama Sai Rama",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "37:02",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
   {
    name: "Vayukumara Vanara Veera",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-14",
    startTime: "40:19",
    gender: "M",
    singer: 'Neeraj'
  },
  //21st May 2026
   {
    name: "Baba Aao Mere Keerthan Mein",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "0:01",
    gender: "F",
    singer: 'Sahiti'
  },
   {
    name: "Eshwar Allah Terenam Sai Terenam",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "4:00",
    gender: "M",
    singer: 'Sridhar'
  },
  {
    name: "Hey madhava Hey Madhusudana",
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "7:50",
    gender: "F",
    singer: 'Yoshitha & Vani'
  },
  {
    name: "Jagatpalana Jaganmohana",
    shruthi: { gents: "2P"},
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "11:00",
    gender: "M",
    singer: 'Sai Karthik'
  },
  {
    name: "Jaya Ho Sairam (2)",
    shruthi: { gents: "", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "15:25",
    gender: "F",
    singer: 'Sahiti & Praneetha'
  },
  {
    name: "Bolo Narayana Jai(2) Vittala",
    shruthi: { gents: "", ladies: "7P" },
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "22:13",
    gender: "F",
    singer: 'Chamundeshwari '
  },
  {
    name: "Gangadhara Hara Gangadhara Hara Kailasa natha prabho",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "25:10",
    gender: "F",
    singer: 'Vathsalya & Sai Shruthi'
  },
  {
    name: "Sharavana Bhavatava Sharanam(2)",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-21",
    startTime: "27:15",
    gender: "M",
    singer: 'Lal '
  },
  //28th May 2026
  {
    name: "Sharanam Sharanam Pahi Gajanana",
    shruthi: { gents: "4P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "0:01",
    gender: "M",
    singer: 'Neeraj'
  },
  {
    name: "Budha Mahavir Eshu Sai",
    shruthi: { gents: "", ladies: "5P" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "4:32",
    gender: "F",
    singer: 'Sahiti'
  },
  {
    name: "Omkaara Bheejaakshari Saishwari",
    shruthi: { gents: "", ladies: "1P" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "9:06",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Raghunandana Raghava Rama Hare",
    shruthi: { gents: "3P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "12:15",
    gender: "M",
    singer: 'Sai Karthik'
  },
  {
    name: "Mohana Mukunda Hari Giridhara Govinda Hari",
    shruthi: { gents: "", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "17:56",
    gender: "F",
    singer: 'Praneetha & Vani'
  },
  {
    name: "Sarvadharma Swaroopa Sai",
    shruthi: { gents: "", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "22:25",
    gender: "F",
    singer: 'Sai Harshitha & Yoshitha'
  },
  {
    name: "Gopala Giridhara Bala",
    shruthi: { gents: "4P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "27:08",
    gender: "M",
    singer: 'Eshwar'
  },
  {
    name: "Keshava Madhava Tumaho Aatma Rama",
    shruthi: { gents: "", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "31:08",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
  {
    name: "Chandravadana Kamala Nayana",
    shruthi: { gents: "", ladies: "3P" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "34:28",
    gender: "F",
    singer: 'Chamundeshwari'
  },
  {
    name: "Shath Baar Kahore Sairam",
    shruthi: { gents: "4P", ladies: "" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "36:48",
    gender: "M",
    singer: 'Neeraj'
  },
  {
    name: "Gurunanak jiki Jai Jai Kaar",
    shruthi: { gents: "", ladies: "2P" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "40:46",
    gender: "F",
    singer: 'Sahiti & Yoshitha'
  },
  {
    name: "Sarvadharma Priya Deva",
    shruthi: { gents: "", ladies: "4P" },
    day: "Thursday",
    dateSung: "2026-05-28",
    startTime: "44:25",
    gender: "F",
    singer: 'Sai Harshitha & Vani'
  },
  //4th June 2026
  {
    name: "Jai Ganesh(3) Deva",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "0:01",
    gender: "F",
    singer: 'Sai Harshitha & Vathsalya'
  },
   {
    name: "Sadguru Sairam Jai Bolo Sadguru Sairam",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "4:10",
    gender: "M",
    singer: 'Lal'
  },
   {
    name: "Jaya Devi Durga gowri Shankari parvati",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "9:00",
    gender: "F",
    singer: 'Praneetha & Vani'
  },
   {
    name: "Pannaga Sayana Kali Avatara",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "13:58",
    gender: "M",
    singer: 'A.Srinivas'
  },
   {
    name: "Jaya(2)Rama Jaya Raghurama Dasaratha Nandana",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "19:34",
    gender: "F",
    singer: 'Sahiti'
  },
   {
    name: "Dayakaro Sai Narayana",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "24:08",
    gender: "M",
    singer: 'Abhishek'
  },
   {
    name: "Radhe Radhe Govinda Gopala Radhe",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "29:43",
    gender: "F",
    singers: 'Geetha,Jyothi & Eshwari'
  },
   {
    name: "Bhajamana Panduranga Vittala Jai Vittala",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "32:23",
    gender: "M",
    singer: 'Sai Karthik'
  },
   {
    name: "Kailasa Nathaya Namah Om",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "35:19",
    gender: "F",
    singer: 'Chamundeshwari'
  },
   {
    name: "Satyam Gnanamanantham Brahma",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "37:50",
    gender: "M",
    singer: 'Eshwar'
  },
   {
    name: "Nandalala yadu nandalala",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "40:03",
    gender: "F",
    singer: 'Vathsalya & Nivedita'
  },
   {
    name: "Gopala Sai gopala",
    day: "Thursday",
    dateSung: "2026-06-04",
    startTime: "42:07",
    gender: "M",
    singer: 'Lal'
  },
  //11th June 2026
  {
    name: "Pahi Gajanana",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Guru Brahma Guru Vishnu Guru Devo Maheshwara",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "F",
    singers: "Geetha & Eshwari"
  },
  {
    name: "Amba Mandahasa Vadani Manohari Sai Jagat Janani",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Dayakaro Shiva Gangadhari",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "F",
    singer: "Sahiti"
  },
  {
    name: "Sundara Shyama Murari Sai",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Ramacharana Sukhadayi Bhajore",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "F",
    singer: "Praneetha & Vani"
  },
  {
    name: "Sai Mahadeva Satya Sai Mahadeva",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Om Shiva (2) Satchitananda Shiva",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "F",
    singers: "Jyothi & Eshwari"
  },
  {
    name: "Krishna Krishna Radha Krishna",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Allah Allah Karopukar",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "F",
    singer: "Sahiti"
  },
  {
    name: "Patita Pavana Ram",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Prabhu Ramachandra Ke Doota",
    day: "Thursday",
    dateSung: "2026-06-11",
    gender: "F",
    singer: "Praneetha & Vani"
  },
  //18th June 2026
  {
    name: "Gajanana Gajanana",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "0:06",
    gender: "F",
    singer: "Praneetha"
  },
  {
    name: "Gurubaba Gurubaba",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "3:15",
    gender: "F",
    singers: "Geetha & Eshwari"
  },
  {
    name: "Durga Bhavani Maa Jaya Jaya Sai Maa",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "5:51",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Hare Rama Hare Rama Rama Rama Hare Hare",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "10:04",
    gender: "M",
    singer: "Lal"
  },
  {
    name: "Muralidhara Hare Mohana Krishna",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "14:34",
    gender: "F",
    singers: "Geetha & Eshwari"
  },
  {
    name: "Sriram Jayaram Jaya Jaya Ram Janaki Jeevana Ram",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "18:02"
  },
  {
    name: "Krishna Murari Gopala Krishna Krishna Sai Gopala",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "22:23"
  },
  {
    name: "Hare Krishna Hare Ram Sairam Sairam",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "26:24",
    gender: "M",
    singer: "Lal"
  },
  {
    name: "Jai (3) Narayana",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "30:42"
  },
  {
    name: "Shambho Mahadeva",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "33:56"
  },
  {
    name: "Bolo Bolo Sabmil Bolo",
    day: "Thursday",
    dateSung: "2026-06-18",
    startTime: "37:51",
    gender: "F",
    singer: "Praneetha & Vani"
  },
  //25th June 2026
  {
    name: "Sanaatana Sarathey Saayeesha",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "0:06",
    gender: "F",
    singer: "Chandini & Harshitha"
  },
  {
    name: "Premamayi Sai Maa Gnanamayi Sai Maa",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "5:10",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Pranaam Sweekaro Sai Mahadeva",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "10:02",
    gender: "F",
    singer: "Praneetha & Vani"
  },
  {
    name: "Rama Sriramachandra Jaya Jaya Rama",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "16:08"
  },
  {
    name: "Madhava Mohana Murari",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "20:24",
    gender: "F",
    singers: "Eshwari & Jyothi"
  },
  {
    name: "Sadguru Nathude Maa Baba",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "23:33",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Srirama Jayarama Jaya Jaya Ram",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "25:35",
    gender: "F",
    singer: "Praneetha & Vani"
  },
  {
    name: "Satya Narayana Govinda Madhava",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "27:48"
  },
  {
    name: "Shiva Shambho Hara (2) Shambho",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "32:18",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Nirupama Gunasadana Neeraja Dhala Nayana",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "34:44",
    gender: "F",
    singers: "Geetha & Eshwari"
  },
  {
    name: "Sri Ranga Hare Vittala Sai Ranga Vittala",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "37:47",
    gender: "F",
    singer: "Chandini & Harshitha"
  },
  {
    name: "Meru Meghaya Mayurasana",
    day: "Thursday",
    dateSung: "2026-06-25",
    startTime: "40:37",
    gender: "M",
    singer: "Sai Karthik"
  },
//2nd July 2026
  {
    name: "Bhavani Nandana Bala Gajanana",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "0:06",
    gender: "F",
    singer: "Praneetha"
  },
  {
    name: "Jaya Guru Omkaara Jaya Jaya Sadguru Omkaara",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "2:10",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Raja Rajeshwari Jaganmohini",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "4:30",
    gender: "F",
    singer: "Vani"
  },
  {
    name: "Mahadeva Maheshwara",
    shruthi: { gents: "4P" },
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "7:46",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Om Sriram Jairam Jai Jai Ram",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "14:08",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Neelakanta Mahadeva Gowri Vandana",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "17:44",
    gender: "F",
    singer: "Nivedita & Sai Harshitha"
  },
  {
    name: "Nandakishora Navanita Chora Sai Gopala",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "20:13",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Bada Chitta Chora",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "24:04",
    gender: "F",
    singers: "Geetha & Eshwari"
  },
  {
    name: "Manuva Bolo Radhe (4) Shyama Naam",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "26:25",
    gender: "F",
    singers: "Eshwari & Jyothi"
  },
  {
    name: "Narayan (2) Bhajaman Narayan",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "30:02",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Om Namo Bhagavatey Vasudevaaya",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "33:12",
    gender: "F",
    singers: "Geetha & Lalitha"
  },
  {
    name: "Jaya Jaya Mangala Sai Namo",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "36:20",
    gender: "F",
    singer: "Sai Harshitha"
  },
  {
    name: "Satyam Gnanamanantham Brahma",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "39:03",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Palani Muruga Vel Muruga",
    day: "Thursday",
    dateSung: "2026-07-02",
    startTime: "41:08",
    gender: "M",
    singer: "Sai Karthik"
  },

//9th July 2026
  {
    name: "Ganesha Charanam Parama Pavanam",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "0:37",
    gender: "F",
    singer: "Praneetha"
  },
  {
    name: "Jaya Guru Jaya Guru Sairam",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "5:32",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Devi Bhavani Jagat Janani",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "8:56",
    gender: "F",
    singer: "Sai Harshitha"
  },
  {
    name: "Sri Rama Jaya Rama Jaya (2) Rama",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "12:37",
    gender: "F",
    singers: "Geetha & Eshwari"
  },
  {
    name: "Hari Naam Gathe Chalo",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "16:33",
    gender: "M",
    singer: "Lal"
  },
  {
    name: "Shambho Shankara",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "21:36",
    gender: "F",
    singer: "Vani"
  },
  {
    name: "Namo Bhagavatey Vasudevaaya",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "26:58",
    gender: "F",
    singer: "Lalitha"
  },
  {
    name: "Nandalala Nandalala Nanda Gopa Nanda Nachey",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "31:09"
  },
  {
    name: "Hey Madhava Hey Madhusudana",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "35:40",
    gender: "F",
    singers: "Vani & Sai Harshitha"
  },
  {
    name: "Vittala Hari Vittala",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "38:33",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Satennam Satennam Satennam Jai Bolo",
    day: "Thursday",
    dateSung: "2026-07-09",
    startTime: "42:13",
    gender: "M",
    singer: "Lal"
  },

//16th July 2026
  {
    name: "Shambu Kumara Gowri Tanaya",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "0:35",
    gender: "M",
    singer: "Abhishek"
  },
  {
    name: "Jaya Guru Omkaara Sai Sadhuru Omkaara",
    day: "Thursday",
    shruthi: { gents: "5P" },
    dateSung: "2026-07-16",
    startTime: "4:06",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Triloka Palini Jagadeeshwari",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "9:26",
    gender: "F",
    singers: "Geetha & Eshwari"
  },
  {
    name: "Namah Shivaya (2)",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "12:22",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Govinda Bolo Gopala Bolo",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "17:22",
    gender: "M",
    singer: "Abhishek"
  },
  {
    name: "Hey Sai Jagannatha (3)",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "22:34",
    gender: "F",
    singer: "Praneetha"
  },
  {
    name: "Sai Hamara Hum Sai Ke",
    day: "Thursday",
    shruthi: { gents: "5.5P" },
    dateSung: "2026-07-16",
    startTime: "27:37",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Tripuraari Shiva Shankara",
    day: "Thursday",
    shruthi: { gents: "5P" },
    dateSung: "2026-07-16",
    startTime: "31:48",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Sri Sai Rama Hare (2)",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "34:23",
    gender: "F",
    singers: "Geetha & Lalitha"
  },
  {
    name: "Hey Govinda Hey Ananda Nanda Gopala",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "37:26",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Guru Paada Vandana Shata Vandana",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "40:00",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Manamohana Nandalal",
    day: "Thursday",
    dateSung: "2026-07-16",
    startTime: "43:00",
    gender: "F",
    singer: "Vani"
  },

  // 13th Aug 2026
  {
    name: "Jaya Jaya Girija Bala Gajanana",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "0:36",
    gender: "F",
    singer: "Sai Shruthi"
  },
  {
    name: "Tumaho Anatha Natha Bhagawan",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "4:07",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Janani Janani Satyasai Shubha Janani",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "8:41",
    gender: "F",
    singers: "Jyothi & Eshwari"
  },
  {
    name: "Rama Sri Ramachandra Jaya Jaya Rama",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "12:18",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Giridhari Lal Shyama Gopal",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "16:47",
    gender: "F",
    singer: "Vathsalya"
  },
  {
    name: "Narayana Hari Narasimha Hari",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "20:44",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Satya Dharma Shanthi Prema Swaroopa Prashanthi Nilaya Deva",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "24:15",
    gender: "F",
    singer: "Vani"
  },
  {
    name: "Raghupati Raghava Raja Ram",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "28:38",
    gender: "M",
    singer: "Santosh"
  },
  {
    name: "Shankara(4) Shambho Shankara",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "33:30",
    gender: "F",
    singer: "Praneetha"
  },
  {
    name: "Satyam Gnanamanantam Brahma",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "37:16",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Sriram Jayaram Jaya Jaya Ram Janaki Jeevana Ram",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "39:24",
    gender: "F",
    singer: "Supraja"
  },
  {
    name: "Jaya Jagat Janani Maa",
    day: "Thursday",
    dateSung: "2026-08-13",
    startTime: "43:58",
    gender: "M",
    singer: "Sai Karthik"
  },

  // 1st Oct 2026
  {
    name: "Mangala Dayaka Hey Gananatha",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "0:16",
    gender: "M",
    singer: "Lal"
  },
  {
    name: "Gurupadavanana Shatavandana",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "3:48",
    gender: "F",
    singer: "Lavanya"
  },
  {
    name: "Jai (3) Sai Maa Hey Sai Saraswati Maa",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "7:17",
    gender: "M",
    singer: "Swaroop"
  },
  {
    name: "Dayabhi Rama Janaki Rama",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "13:45",
    gender: "F",
    singer: "Sunitha"
  },
  {
    name: "Gopala Govinda Govinda Harey Murare",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "17:57",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Dhim Dhim Dhimi Dhimi Natana Shiva",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "21:40",
    gender: "F",
    singer: "Jyothi & Lalitha"
  },
  {
    name: "Jaya Jaya Krishna Yadunandana",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "24:33",
    gender: "M",
    singer: "Lal"
  },
  {
    name: "Govinda Govinda Gaayirey Bhajo",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "28:09",
    gender: "F",
    singer: "Vani & Yoshitha"
  },
  {
    name: "Sairam Ghanashyam Bhagawan Tumhaara Naam",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "32:33",
    gender: "M",
    singer: "Swaroop"
  },
  {
    name: "Jai Hari Bol Jai Seetaram",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "37:10",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Harey Murare Sairam Harey Murare Ram",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "40:55",
    gender: "M",
    singer: "Sridhar"
  },
  {
    name: "Vanamali Vasudeva Jaganmohana",
    day: "Thursday",
    dateSung: "2026-10-01",
    startTime: "44:47",
    gender: "F",
    singer: "Lavanya"
  },
  // 15 Oct 2026
  {
    name: "Parvati Nandana Gajanana",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "0:34",
    gender: "F",
    singer: "Vani & Praneetha"
  },
  {
    name: "Guru Bhagawan Sairam",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "3:44",
    gender: "M",
    singer: "Sridhar"
  },
  {
    name: "Devi Sai Maa",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "6:36",
    gender: "F",
    singer: "Yoshitha, Praneetha & Vani"
  },
  {
    name: "Jaya Maa Jaya Maa Dayakaro Sai maa",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "10:14",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Jaya Maa Hey Sai Maa",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "15:06",
    gender: "F",
    singer: "Sunitha"
  },
  {
    name: "Triloka Palini Jagadeeshwari",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "19:25",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Durga Lakshmi Saraswati Sai jaganmaata",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "22:21",
    gender: "F",
    singer: "Geetha, Jyothi"
  },
  {
    name: "Govindeti Sada Snanam",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "24:24",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Jai Jai Vaishnavi Devi Maa",
    day: "Thursday",
    dateSung: "2026-10-15",
    startTime: "26:52",
    gender: "F",
    singer: "Lavanya"
  },
  // 22 Oct 2026
  {
    name: "Lambodara Hey Vighneshwara",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "0:36",
    gender: "M",
    singer: "Charan"
  },
  {
    name: "Jaya Guru Omkaara Sadhuru Omkaara",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "3:46",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Satya Swaroopini Maa Sai Premaswaroopini Maa",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "8:52",
    gender: "F",
    singer: "Yoshitha"
  },
  {
    name: "Narayana Hari Narayana Bhaja narayana Sai Narayana",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "14:01",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Rama Sumira Man Rama Sumir Man",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "20:57",
    gender: "M",
    singer: "Santosh"
  },
  {
    name: "Beda Paar karo mere Sai",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "25:28",
    gender: "F",
    singer: "Lalitha & Jyothi"
  },
  {
    name: "Nandakishora Navanita Chora Sai Gopala",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "29:25",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Deena Bandhu Vittala Jai",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "33:10",
    gender: "M",
    singer: "Sridhar"
  },
  {
    name: "Gopala Radha Lola",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "37:30",
    gender: "F",
    singer: "Yoshitha & Nivedita"
  },
  {
    name: "Hey Sesha Shayana Narayana",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "40:38",
    gender: "M",
    singer: "Charan"
  },
  {
    name: "SharanGhosha Priyane Ayyappa",
    day: "Thursday",
    dateSung: "2026-10-22",
    startTime: "43:12",
    gender: "M",
    singer: "A.Srinivas"
  },
  // 12 Nov 2026
  {
    name: "Matanga Vadana Aanada Sadana",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "0:39",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Karunakaro Sai Dev",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "4:48",
    gender: "F",
    singer: "Sunitha"
  },
  {
    name: "Sai Mata Pita Deena bandhu Sakha",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "8:54",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Nataraja Namami Shankara",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "13:22",
    gender: "F",
    singer: "Geetha & Eshwari"
  },
  {
    name: "Vinatisuno Mere Sai Bhagawaan",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "16:50",
    gender: "M",
    singer: "Abhishek"
  },
  {
    name: "Narayanaaya Hari Keshavaaya",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "20:22",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Madhuvan ke Murali Waala",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "22:57",
    gender: "M",
    singer: "Eshwar"
  },
  {
    name: "Narayana hari Om (3)",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "25:57",
    gender: "F",
    singer: "Lalitha & Jyothi"
  },
  {
    name: "Govinda Murari Gopala murari",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "29:23",
    gender: "M",
    singer: "A.Srinivas"
  },
  {
    name: "Budha Jorastra Nanak Rupa Parti Sairam",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "33:00",
    gender: "F",
    singer: "Sunitha"
  },
  {
    name: "Jaya Sri Radhe jaya nanda nandana",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "36:40",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Ganga jatadhara Gowri Shankara Girija Mano Ramana",
    day: "Thursday",
    dateSung: "2026-11-12",
    startTime: "39:00",
    gender: "M",
    singer: "Abhishek"
  },
  // 3 Dec 2026
  {
    name: "Parvati Tanaya Vigna Vinashaka",
    day: "Thursday",
    shruthi: { gents: "2P" },
    dateSung: "2026-12-03",
    startTime: "0:12",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Guruvara Nam Pavan Nam",
    day: "Thursday",
    dateSung: "2026-12-03",
    startTime: "5:28",
    gender: "F",
    singer: "Vani"
  },
  {
    name: "Jai Jai Vaishnavi Devi Maa",
    day: "Thursday",
    shruthi: { gents: "6P" },
    dateSung: "2026-12-03",
    startTime: "9:17",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Nanda Ke Dularey Yashoda Key Pyarey",
    day: "Thursday",
    dateSung: "2026-12-03",
    startTime: "12:45",
    gender: "F",
    singer: "Preethi"
  },
  {
    name: "Hey Parthipurisha Prashanthi vasa Sai Murari",
    day: "Thursday",
    shruthi: { gents: "2P" },
    dateSung: "2026-12-03",
    startTime: "16:25",
    gender: "M",
    singer: "Sai Karthik"
  },
  {
    name: "Sri Rama Jaya Rama Jaya Jaya Rama",
    day: "Thursday",
    dateSung: "2026-12-03",
    startTime: "21:19",
    gender: "F",
    singer: "Geetha & Eshwari"
  },
  {
    name: "Krishna Krishna Manamohana",
    day: "Thursday",
    dateSung: "2026-12-03",
    startTime: "25:26",
    gender: "F",
    singer: "Chamundeshwari"
  },
  {
    name: "Sai Mahadeva Satyasai Mahadeva",
    day: "Thursday",
    dateSung: "2026-12-03",
    startTime: "28:24",
    singer: ""
  },
  {
    name: "Sai Rama Sai Krishna Namo Namo",
    day: "Thursday",
    dateSung: "2026-12-03",
    startTime: "33:55",
    gender: "F",
    singer: "Jyothi & Eshwari"
  },
  {
    name: "Jai Hari Krishna (2)",
    day: "Thursday",
    dateSung: "2026-12-03",
    startTime: "37:49",
    gender: "F",
    singer: "Nivedita & Preethi"
  },
  {
    name: "Jagadeesha Bhuvanesha Vallisha Murugesha",
    day: "Thursday",
    shruthi: { gents: "2P" },
    dateSung: "2026-12-03",
    startTime: "39:57",
    gender: "M",
    singer: "Sai Karthik"
  },

];
