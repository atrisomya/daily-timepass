/* Extra titles that show up while people type, so the list does not give the answer away.
   Movies from hollywood.js and bollywood.js are added automatically. */
const MORE_H = `
10 Things I Hate About You
12 Angry Men
500 Days of Summer
A Beautiful Mind
A Quiet Place
A Star Is Born
Aladdin
Alien
Amadeus
American Beauty
American Psycho
Ant-Man
Apollo 13
Arrival
Avengers: Endgame
Avengers: Infinity War
Baby Driver
Batman Begins
Beauty and the Beast
Big
Big Hero 6
Birdman
Black Panther
Black Swan
Blade Runner
Bohemian Rhapsody
Braveheart
Bridesmaids
Captain America: Civil War
Casablanca
Casino Royale
Catch Me If You Can
Cars
Charlie and the Chocolate Factory
Chicago
Cinderella
Clueless
Crazy Rich Asians
Crazy, Stupid, Love
Deadpool
Despicable Me
Die Hard
Dirty Dancing
District 9
Django Unchained
Doctor Strange
Dune
Dunkirk
E.T. the Extra-Terrestrial
Edward Scissorhands
Elf
Encanto
Everything Everywhere All at Once
Fast & Furious
Ferris Bueller's Day Off
Fight Club
Ford v Ferrari
Free Guy
Get Out
Ghost
Ghostbusters
Gladiator
Gone Girl
Gone with the Wind
Good Will Hunting
Goodfellas
Gravity
Grease
Green Book
Groundhog Day
Guardians of the Galaxy
Hacksaw Ridge
Harry Potter and the Chamber of Secrets
Harry Potter and the Deathly Hallows
Harry Potter and the Goblet of Fire
Harry Potter and the Prisoner of Azkaban
Her
Hidden Figures
Home Alone 2: Lost in New York
How to Train Your Dragon
Hugo
I Am Legend
Ice Age
Independence Day
Indiana Jones and the Last Crusade
Inside Out
Into the Wild
It
Jerry Maguire
John Wick
Joker
Jojo Rabbit
Jumanji
Juno
Jurassic World
Kill Bill
King Kong
Knives Out
Kung Fu Panda
Legally Blonde
Life of Pi
Lilo & Stitch
Little Miss Sunshine
Little Women
Logan
Lost in Translation
Love Actually
Mad Max: Fury Road
Madagascar
Mamma Mia!
Marriage Story
Mary Poppins
Memento
Men in Black
Minions
Misery
Mission: Impossible
Moana
Moneyball
Monsters, Inc.
Mrs. Doubtfire
Mulan
My Cousin Vinny
Night at the Museum
No Country for Old Men
Notting Hill
Now You See Me
Ocean's Eleven
Oppenheimer
Parasite
Passengers
Pirates of the Caribbean
Pitch Perfect
Pretty Woman
Pride & Prejudice
Psycho
Pulp Fiction
Rain Man
Ready Player One
Rocky
Rush Hour
Saving Private Ryan
Scarface
School of Rock
Se7en
Sherlock Holmes
Shutter Island
Silver Linings Playbook
Skyfall
Slumdog Millionaire
Snow White and the Seven Dwarfs
Soul
Speed
Spider-Man
Spider-Man: Into the Spider-Verse
Spider-Man: No Way Home
Split
Star Wars
Superbad
Superman
Taken
Tangled
Taxi Driver
Ted
Tenet
Terminator 2: Judgment Day
The Avengers
The Big Short
The Blair Witch Project
The Breakfast Club
The Conjuring
The Dark Knight
The Departed
The Exorcist
The Fault in Our Stars
The Godfather
The Grand Budapest Hotel
The Great Gatsby
The Green Mile
The Greatest Showman
The Hunger Games
The Imitation Game
The Incredibles
The Intern
The Jungle Book
The Karate Kid
The Little Mermaid
The Lord of the Rings
The Mask
The Menu
The Notebook
The Parent Trap
The Prestige
The Princess Bride
The Princess Diaries
The Proposal
The Pursuit of Happyness
The Revenant
The Shape of Water
The Shining
The Silence of the Lambs
The Sixth Sense
The Sound of Music
The Terminal
The Terminator
The Truman Show
The Usual Suspects
The Wizard of Oz
There Will Be Blood
Thor: Ragnarok
Top Gun
Top Gun: Maverick
Transformers
Twilight
Venom
WALL-E
Whiplash
White Chicks
Who Framed Roger Rabbit
Wicked
Wonder Woman
X-Men
Yesterday
Zodiac
Zombieland
Zootopia
`;

const MORE_B = `
A Wednesday
Ae Dil Hai Mushkil
Aashiqui 2
Agneepath
Airlift
Amar Akbar Anthony
Anand
Animal
Article 15
Badhaai Ho
Badla
Baahubali
Baazigar
Baghban
Baahubali 2
Band Baaja Baaraat
Bareilly Ki Barfi
Bhaag Milkha Bhaag
Bhool Bhulaiyaa
Black
Bodyguard
Bunty Aur Babli
Chachi 420
Chandni
Chennai Express
Chhichhore
Chup Chup Ke
Chupke Chupke
Coolie No. 1
Cocktail
Dabangg
Darr
Dear Zindagi
Deewaar
Delhi Belly
Dev.D
Dhadak
Dhamaal
Dhoom
Dhoom 2
Dhoom 3
Dil Bechara
Dil Dhadakne Do
Dil Se
Dil To Pagal Hai
Don
Dostana
Dream Girl
Drishyam 2
Dum Laga Ke Haisha
Dunki
English Vinglish
Ek Tha Tiger
Ek Villain
Fanaa
Fukrey
Gadar
Gangubai Kathiawadi
Garam Masala
Ghajini
Gol Maal
Golmaal
Golmaal Returns
Good Newwz
Guide
Gunday
Guru
Haider
Happy New Year
Highway
Hindi Medium
Housefull
Hum Aapke Hain Koun
Hum Dil De Chuke Sanam
Hum Saath-Saath Hain
Hum Tum
Humpty Sharma Ki Dulhania
Ishqiya
Jaane Tu Ya Jaane Na
Jaane Bhi Do Yaaro
Jawan
Jodhaa Akbar
Jo Jeeta Wohi Sikandar
Jolly LLB
Judwaa
Kaabil
Kabir Singh
Kabhi Alvida Naa Kehna
Kahaani
Kal Ho Naa Ho
Kalank
Kaminey
Kapoor & Sons
Karan Arjun
Kedarnath
Kesari
Khosla Ka Ghosla
Kick
Koi Mil Gaya
Krrish
Laapataa Ladies
Lage Raho Munna Bhai
Love Aaj Kal
Lootera
Luka Chuppi
Ludo
M.S. Dhoni: The Untold Story
Main Hoon Na
Maine Pyar Kiya
Malamaal Weekly
Mardaani
Masaan
Mary Kom
Mohabbatein
Mother India
Mr. India
Mughal-E-Azam
Mujhse Shaadi Karogi
My Name Is Khan
NH10
Namastey London
Neerja
Newton
Oh My God
Omkara
OMG 2
Padmaavat
Pad Man
Pardes
Partner
Pathaan
Phir Hera Pheri
Piku
Pink
Prem Ratan Dhan Payo
Pyaasa
Pyaar Ka Punchnama
Qayamat Se Qayamat Tak
Raajneeti
Raanjhanaa
Raazi
Raees
Rab Ne Bana Di Jodi
Ra.One
Race
Raja Hindustani
Ram-Leela
Rang De Basanti
Rangeela
Refugee
Rock On!!
Rockstar
Rowdy Rathore
Sadak
Saathiya
Sanju
Sarfarosh
Satya
Shaadi Mein Zaroor Aana
Shershaah
Shubh Mangal Saavdhan
Silsila
Simmba
Singham
Sonu Ke Titu Ki Sweety
Special 26
Student of the Year
Stree 2
Sultan
Super 30
Taal
Talaash
Talvar
Tamasha
Tanu Weds Manu
Tere Naam
Thappad
Tiger Zinda Hai
Toilet: Ek Prem Katha
Tumbbad
Udaan
Udta Punjab
Uri: The Surgical Strike
Veer-Zaara
Vivah
Wake Up Sid
War
Welcome
Zero
`;
