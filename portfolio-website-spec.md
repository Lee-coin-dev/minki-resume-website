# 대학 입시 포트폴리오 웹사이트 — Cursor 프로토타입 지시서

> **이 파일의 용도**: Cursor에게 "이 마크다운 파일을 읽고 프로토타입을 만들어줘"라고
> 그대로 지시하기 위한 문서입니다. `[ ]`, `TODO`, `(편집)` 표시된 부분은
> 직접 채워 넣거나 수정한 뒤 사용하세요.

---

## 0. 디자인 레퍼런스

- **참고 사이트**: https://readymag.website/u3657381597/Yeonjusuh/

| 항목 | 관찰 내용 (편집) |
|---|---|
| 전체 무드 | 예: 미니멀 / 매거진 에디토리얼 / 아트 갤러리 / 감성적 |
| 배경색 | 예: 아이보리 화이트(#F5F3EE) |
| 포인트 컬러 | 예: 딥그린(#2C3B2E) |
| 텍스트 컬러 | 예: 블랙(#111111) |
| 제목 폰트 스타일 | 예: 세리프, 얇은 굵기, 대문자, 자간 넓음 |
| 본문 폰트 스타일 | 예: 산세리프, 작은 사이즈, 라인하이트 넓음 |
| 그리드 성격 | 예: 비대칭 그리드 / 이미지가 텍스트를 가로지름 / 여백 큼 |
| 스크롤 방식 | 예: 세로 스크롤에 섹션마다 이미지가 페이드인 |
| 이미지 스타일 | 예: 풀블리드(화면 꽉 채움) 사진 / 얇은 테두리 프레임 |
| 내비게이션 방식 | 예: 좌측 고정 사이드 내비 / 우측 상단 미니멀 텍스트 메뉴 |
| 특징적인 인터랙션 | 예: 커서를 따라다니는 텍스트, 스크롤 시 이미지 확대 |
| 기타 특이사항 | (편집) |
---

## 1. 프로젝트 개요

- **목적**: 고등학교 입시(수시/특기자/해외대학 지원 등)를 준비하는 중학생의 개인 포트폴리오 웹사이트 프로토타입
- **참고 스타일**: Readymag 기반 에디토리얼/매거진 스타일 개인 사이트 (0번 섹션 참고)
- **대상 독자**: 입학사정관, 추천서 작성 교사, 인터뷰어
- **핵심 원칙**: Resume 항목을 단순 나열이 아닌, 이미지·미디어와 함께 **비주얼 스토리텔링**으로 전달. 여백과 타이포그래피로 "짜임새 있는 매거진을 넘기는" 느낌을 준다.

---

## 2. 기술 스택

- **프레임워크**: React + Vite
- **스타일링**: Tailwind CSS + 커스텀 CSS (Readymag 특유의 세밀한 여백/타이포는 Tailwind 기본값을 넘어서는 커스텀 값이 필요할 수 있음)
- **애니메이션/스크롤**: Framer Motion (스크롤 트리거 페이드인, 패럴랙스), Lenis 또는 `scroll-behavior: smooth` (부드러운 스크롤)
- **폰트**: Google Fonts 또는 자체 호스팅 폰트 — 0번 섹션에서 정한 제목/본문 폰트 반영

---

## 3. 전체 구조

- **형식**: 싱글 페이지 세로 스크롤 (섹션 간 앵커 이동), Readymag 특유의 "페이지를 넘기는 듯한" 섹션 전환감 재현
- **내비게이션**: 화면 한쪽에 고정된 미니멀 텍스트 메뉴 (0번 섹션에서 관찰한 위치·스타일 따름). 스크롤에 따라 현재 섹션이 하이라이트됨
- **섹션 순서**:
  1. Introduction (인트로 / 커버)
  1-1. About Me
  2. Academics
  3. Activities
  4. Projects
  5. Volunteership
  6. Research & Publication
  7. Honors & Certificate
  8. Contact

---

## 4. 섹션별 상세 명세

각 섹션은 아래 형식을 따르며, `레이아웃 지시`는 Cursor가 컴포넌트를 만들 때 참고하는 지시문입니다.

### 4.1 Introduction
- **역할**: 사이트의 "표지" — 매거진 커버처럼 강한 첫인상
- **Reference Image**: images/intro/introimage.png
- **포함 내용**:
  - 이름 (대형 타이포, 화면 중심 또는 좌측 정렬): Minki Suh
  - 대표 사진 또는 배경 풀블리드 이미지: images/intro/introimage.png
  - 짧은 소개 문단: Weclome to Minki Suh. This website is my integrated portfolio that ranges from Activities, Projects, Volunttership and Honors.
- **레이아웃 지시**: 뷰포트 전체를 채우는 히어로 섹션. 이름은 화면의 40~60% 너비를 차지할 정도로 크게. 이미지는 텍스트 뒤 또는 옆에 풀블리드로 배치. 스크롤 다운 유도 아이콘 하단에 배치.

#### 4.1.1 About Me
- **역할**: '내'가 누구인지 알려주는, 인상을 남기기 위한 자기 소개 섹션.
- **Reference Image**: images/intro/profile.jpg
- **포함 내용**:
  - 소개 문단: Hello I am Irene Minki Suh and I am a ninth grader at Fay School from the Republic of Korea. Hesperonis was a semi-aquatic bird that lived during the Cretaceous Period. They always had to dive underwater and hunt for food, despite the furious predators. However, even if they know the high risks of going underwater, they always do. I believe that this represents my way of living my life. People around me always tell me, “Do only the useful things in life” and sometimes they don’t have the same standards as me in terms of what is useful or not. I believe that the standard of usefulness in life is everything. Everything will be used one day in life, which is why I don’t regret spending my time on many different things rather than focusing on one thing when I was younger. For me, I never regretted a single thing that I have done in life and I am still willing to take bigger risks as I grow up like how hesperonis dives underwater everyday, knowing that there are risks.
    - 작은 Contact Form Card: 
    Name: Minki Suh
    Email: minkisuh@caelumprep.com
    Tel: (+82)10-6251-6701
    Address: 37-48 Jamwon-Ro, Seoul, South Korea
- **레이아웃 지시**: 뷰포트 전체를 채우는 히어로 섹션. 소개 문단을 뷰포트의 70%정도로 배치. 소개문단 우측에 프로파일 이미지를 배치. 프로파일 이미지 밑에 Contact Form Card배치.


#### 4.1.2 Introduction Video
- **역할**: Introudction Video 보여주기.
- https://www.youtube.com/watch?v=rH1UuhRG2pA 유투브 미디어 플레이어 삽입.


### 4.2 Academics
- **Reference Image Folder**: images/academics
- **포함 내용**: 
Logo image: images/academics/seoul-academy.png
Seoul Academy  16, Samseong-ro 64-gil, Gangnam-gu, Seoul, 06191, Republic of Korea          (5th ~ 7th) January 2022 ~ June 2025
Logo image: images/academics/fay-school.png
Fay School  48 Main St, Southborough, MA 01772 USA                                                                        (8th) September 2025 ~ Present

- **레이아웃 지시**: 텍스트 중심 섹션이므로 타이포그래피 위계로 정보 밀도 조절. 각 학력 왼쪽에 대응되는 학교 로고 이미지 삽입.

### 4.3 Activities
- **포함 내용**: 활동명/소속/기간/역할, 성과 중심 설명, 특기 분야 소개
- **Reference Image Folder**: images/activities
- **레이아웃 지시**: 카드가 아닌 "매거진 화보"처럼 이미지가 크게, 텍스트는 이미지 옆 또는 위에 캡션 형태로. 항목마다 이미지 크기·위치를 다르게 배치해 리듬감을 준다 (비대칭 그리드). No image 지칭 시 텍스트만 사용. 이미지가 placeholder로 지칭되어 있을 시 회색 박스로 추후 편집점 명시. 이미지 중복 시 중복 이미지를 삽입하지 않고 해당 이미지에 두 이력을 함께 서술하는 레이아웃 사용.

video: https://www.youtube.com/watch?v=pX2h2gdSP1E
Student Council							                                        
Secretary & 7th Grade Representative & 6th Grade Representative                                                    Aug 2023 ~ July 2025
As a leading position, organized and created school events, such as science fair, bazaar market, sports day, and donations to the Purme Foundation, which supports people with autism through medical treatment, special job education.
Organized all the information during the Student Council Meetings, which happened every Wednesday.
Sharpened my public speaking skills by sharing my ideas to the school as a secretary/class representative.
Grew problem-solving capabilities through listening to the diverse concerns and perspectives of the students. 

image: images/activities/council.png
Class Representative                                                                                                                                          Aug 2023 ~ July 2025   
Attended school admission events as an assistant guide, introducing school features including faculties, facilities, curricula, and affiliated charity groups called Good Neighbors and Purme Foundation.
Discovered the fact that getting things done often needs understanding upon what people feel, rather than only following the rule book.
Learned how to say “no” to people when they had unrealistic expectations of demands. 

image: No image
Admission Helper at Fay School                                                                                                 September 2025 ~ Present                            
Helped admissions in creating videos about Fay School and communicating with students’ families and preparing gifts for the newly incoming families. 
Learned how it feels like to be a person who is helping from behind the scenes. 
Bridged the gap between the school and the newly incoming families, which showed me not only the school attendants, but also the people whose wish was coming to our school.
 
video: https://www.youtube.com/watch?v=ZfpBdN6c6WE
Rhythmic Gymnastics 									       Jan 2016 ~ Present
Freehand, Ball, Clubs, and Ribbon Gymnastics 
Competed in gymnastics competitions, including 2023 The Fairy Korea, 2023-2024 SHINE Cup Rhythm Gymnastics Competition, and The Seoul RG Challenge Cup, placing 2nd in the Ball routine and Rhythm Gymnastics.
Conditioned by the brain to handle anxiety and maintain extreme focus through numerous experiences of performing in front of large crowds within 60-90 seconds. 
Taught me how to recover from visible or public failures without panic ruining my entire performance. 

video: https://www.youtube.com/watch?v=svDEqpIuuas
K-pop Dance                                                                                                                                                 Jan 2025 ~ March 2025
Choreographer
member of a Dance Club, performed at major school events such as Halloween and Winter Festival, creating dance choreography by modifying K-pop dance inspired by Supershy and Rockstar.
Expanded student engagement and learned how to lead the team by trying out different dances by myself.

video: https://www.youtube.com/watch?v=ZdLqFO6Ybuo
Orchestra
Aug 2024 ~ Jun 2025
As a member of the orchestra as a flutist, I performed at major annual events such as the Thanksgiving Service, Christmas festival, and Spring concert, representing the orchestra at the Admissions Information Session Pre-Ceremony.
I learned to split my focus, so that I could listen to all the other instruments as well and create a harmony. 

image: images/activities/orchestra.png
Wind Ensemble 
Aug 2025 ~ present
As an active member as a flutist in the Wind Ensemble, performed at major annual events such as the winter concert and the Spring concert. 
Served as a second chair for eighth grade and as the first chair for my ninth grade year.
Playing with four other flutists, I could learn from each other and learned how to maintain the precise tones to harmonize everything together. 

image: images/activities/musical.jpg
Bye Bye Birdie Musical                                                                                                                                   Nov 2025 ~ April 2026
Played a role called Mrs. Cooper, who was a parent of two kids. I was involved in songs and dances such as, Kids, Ed Sullivan, and Honestly Sincere. I learned how to be punctual and dedicated to work with a big group of people. 
saw how incredibly a group of people can work together, rather than an individual.

video: https://www.youtube.com/watch?v=EXwMRhyvPlc
Red Cross Orchestra                                                                                                                            June 2026 ~ present                                                                                                                       Flutist  & volunteer                                                                                                                                              
Red Cross Orchestra is an orchestra that works as a volunteer charity group as well. We have numerous events and volunteering opportunities, such as performing at the prison. I participate as a flutist. 
Realized that music is not only my personal status, but also a tool to donate my talent and comfort the communities. 

image: No image
Eco-Alliance       										Aug 2025 ~ present                                    
Eco-Alliance is the environmentally friendly group that has the ultimate goal of saving the Earth. I was an active member of the eco- alliance club, leading speeches on Earth days and working on projects for the environment.
Got opportunities to speak in front of a crowd on days like the Earth day and developed daily awareness of waste getting produced when it is unnoticed by people. 

video: https://www.youtube.com/watch?v=z9MJi_-yYUg
Tennis Varsity at Fay School							        February 2026 ~ Present
Single/Double player
As a single and double player at Fay, I competed against St.Marks School, Groton School, Middlesex School, Austin Prep, Windsor School, and Dana Hall School.
Increased my game experiences through playing two games every week and cooperating with my teammates during every practice and games.

image: images/activities/volleyball.jpg
Volleyball Junior Varsity at Fay School                                                                                     September 2025 ~ Present                                                                                                   
Trying out all the positions- a setter, a receiver, and a hitter in Volleyball; participated in the weekly competitions against Dana Hall School, Worcester School, and Middlesex School.
Helped experiencing new types of sports and learning how to work together as a whole team.
Built social skills , since it was my first time playing sports with people all around the world.

image: images/activities/ski.jpg
Skiing at Fay School                                                                                                                   November 2025 ~ Present
Compared to artificial construction of ski place in South Korea, the new experience in Nashoba Valley Ski Area gave a new perspective on the nature-friendly skiing course
Learned how to help students that are struggling through teaching my peers how to ski if they are a beginner.



### 4.4 Projects
- **포함 내용(프로젝트별)**: 프로젝트명/기간/역할/툴, 목표-과정-결과 요약, 링크
- **Reference Image Folder**: images/projects 폴더 참조, 파일 이름 확인
- **레이아웃 지시**: 프로젝트 1개당 하나의 "스프레드(spread)"처럼 구성 — 큰 스크린샷/데모 이미지 + 옆에 설명 텍스트. 스크롤에 따라 순차적으로 등장 (페이드인 또는 슬라이드인). No image 지칭 시 텍스트만 사용. 이미지가 placeholder로 지칭되어 있을 시 회색 박스로 추후 편집점 명시. 이미지 중복 시 중복 이미지를 삽입하지 않고 해당 이미지에 두 이력을 함께 서술하는 레이아웃 사용.

image: placeholder
Automata Project								          November 2025 ~ May 2026
The Automaton project was where the students created their own Automatons (self-operating machine) with a partner during Creators class. Creating two drafts and one final one, called “The Waves,” I represented the flow of time by means of the metaphor of waves, symbolizing permanent life. 

image: images/projects/aiwebsite.png
Identity Website Development/ AI Vibe-Coding			           May 2026 - Aug 2026
https://lee-coin-dev.github.io/minki-portfolio/Minki_Mainpage/
Project Leader / Front-End Developer
As a project leader, founded and led a multidisciplinary team to develop an AI-assisted website, coordinating designers and planners through clear role delegation and communication from concept to implementation.
Developed computer language skills and AI prototyping such as Javascript and HTML, applying them to make my own identity portfolio website.

image: images/projects/photojournalism.png
Photojournalism: Tennis with Nature			 		           May 2026 - Aug 2026
Main Writer and Editor
Researched and authored a photojournalism project projecting how Tennis courts should be constructed to preserve nature, combining environmental analysis with visual elements. 
Conduct research and synthesized  sources into a cohesive narrative, strengthening research and writing skills.


### 4.5 Volunteership
- **포함 내용**: 종목/봉사 분야, 소속, 기간, 직책, 성과 또는 봉사 내용
- **레이아웃 지시**: 이미지 없이 텍스트만 배치. 각 활동 타이틀을 크게하고, 포지션/기간 등을 아래에 sub-heading 스타일로 배치, 이후 밑에 설명 배치.

Basketball Competition Game Changer Helper
April 2026
Helped out in keeping the score board and creating posters to cheer for teams.
Discovered that my positive attitude and enthusiasm can help the players on the courts as well.

Marine Lens: Florida Keys                                                                                                                        August 2026                                                                                                                                   
Citizen Scientist   https://drive.google.com/file/d/1mVBHTCLfL7Lyn6pvLZVbj8ybyiN_KgA6/view?usp=sharing  
Contributed to marine conservation by analyzing over 100 underwater video clips of the Western Dry Rocks ecosystem to classify fish species for a comprehensive analytical report detailing ecosystem observations.

Beluga Bits 										        August 2026
Citizen Scientist    https://drive.google.com/file/d/1tJ4Hoa_wuGEmA3KVKLiGPHC4IOSHEc80/view?usp=sharing                                                                                                                                 
Analyzed underwater photography of beluga whales in Hudson Bay, Canada, classifying visual data to support marine researchers in tracking population dynamics, migration movements, and social behaviors.

Red Cross Youth Orchestra Somang Prison Annual Recital                                                                 August 2026
Flutist	https://www.youtube.com/watch?v=EXwMRhyvPlc
Served as a flutist with the Red Cross Youth Orchestra during skill-based volunteer visits to Somang Prison, performing for incarcerated individuals to share the uplifting power of music with socially isolated populations.


Easter Egg for Pre-K students helper
April 2026
I hide easter eggs for the Pre-K easter egg hunt.
Adapted environments to ensure safety while developing the skills of the toddlers. 

Food organization at St. Mark’s
October 2025            
I organized food that was sent to the Charities.  
Managed the food storage and learned how the distribution center operates  	

Department of Children and Family Gift Assembly 	                                                                        	                                     Dec 2025
Gift Coordinator
Organized gifts by recipient and supplemented auxiliary gift sets with age-appropriate items based on the child’s preference.
transformed the massive influx of student donations into an organized pile of gifts, so that it is ready for the donation.



### 4.6 Research & Publication
- **포함 내용**: 하단 서술.
- **Reference Image Folder**: images/research 폴더 참조, 파일 이름 확인
- **레이아웃 지시**: 학술적 신뢰감을 위해 이 섹션만 상대적으로 정돈된 그리드(대칭)로. 논문 표지/포스터 이미지를 썸네일로, 클릭 시 상세 텍스트 확장(아코디언 또는 모달).

image: images/research/westerninterior.png
Western Interior Sea: Marine Life Before and After K-Pg Extinction							         July 2026
Curieux Review(https://docs.google.com/document/d/1OfJgRQNE4EbtaRdvdlw6CpsWh8FTPu0A5Kc1FzxkorQ/edit?tab=t.0)
Authored a research paper that analyzes the prehistoric Western Interior Sea marine ecosystem and draws paleontological parallels between its eventual collapse and modern anthropogenic climate change.

The Dynamic Nature of Western Music Throughout Its History                                                         August 2026
Social Science and Humanities Journal   https://sshjournal.com/index.php/sshj/article/view/2399
Authored a research paper by leveraging live performance experience and technical flute expertise to trace the historical evolution of the instrument while focusing on design specifications, acoustics, and performance techniques from ancient Greece through African-American jazz.





### 4.7 Honors & Certificate
- **포함 내용**: 하단 내용 참조.
- **Reference Image Folder**: images/honors 폴더 참조, 파일 이름 확인
- **레이아웃 지시**: 각 섹션별로 상장/자격증 이미지를 촘촘한 그리드(갤러리)로 배치, 이미지 그리드 옆에 텍스트 배치. 이미지 파일 placeholder 명시할 시 회색 박스로 대체.

image: placeholder
<Academic Honors & Awards>
Effort High Honors (Fay School)							                           Jun 2026
Academic High Honors (Fay School)					                            	             Dec 2025
Honor Roll      										            June 2025
Chinese Character Proficiency Test                                                                                                            October 2021
Chinese Character Proficiency Test                                                                                                                  June 2021
The Best Reader Award                                                                                                                          February 2022 
Most Improved Math Award                                                                                                                             June 2025                                                                                                                                                      
89th Rising Stars Competition: Second place                            					        August 2025	
Certificate of Participant National History Day Korea                                                                              February 2025
Best Debater                                                                                                                                             December 2024 Academic Excellence in Mathematics                                                                                                     December 2024
Promising Young Writer                                                                                                                          December 2024
Principal’s Honor Roll                                                                                                                             December 2024
Social Science and Humanities Journal Certificate of Publication                                                              August 2026
Zooniverse(Online Citizen Platform) Beluga Bits Volunteer Certificate                                                     August 2026
Zooniverse(Online Citizen Platform) Marine Lens Volunteer Certificate                                                   August 2026

image: placeholder
<Arts Honors & Awards>
Science imagination drawing contest: Second Place                                                                                       April 2019
84th World Children’s Art Conference: Second Place                                                                                      July 2019
Young Talented Musician                                                                                                                                 June 2025
Picasso Award                                                                                                                                                   June 2025
National Student Music Competition(Piano): First place                                                                           October 2020
Outstanding Dancer                                                                                                                                 December 2024  
82th World Children’s Art Conference: First Place                                                                                           July 2018

image: images/honors/rhythm1.jpg ~ rhythm5.jpg
<Sports Honors & Awards>
Love “RG” Challenge 2021(Ball): First place                                                                                             January 2021	
Love “RG” Challenge 2021: First place                                                                                                      January 2021	
2022 “THE FAIRY” KOREA(clubs): Second place                                                                               November 2022 
2022 “THE FAIRY” KOREA: First place                                                                                              November 2022    
2021 “THE FAIRY” KOREA(clubs): Second place                                                                               December 2021
2021 “THE FAIRY” KOREA: First place                                                                                               December 2021      
2ND ANNIVERSARY OF TEAM 5H THE “HARMONY”: Fourth place                                                     June 2021
RE:BORN PROJECT(Ribbon): Third place                                                                                                    May 2021
2ND SEOUL RG CHALLENGE CUP(clubs): First place                                                                             April 2023
2ND SEOUL RG CHALLENGE CUP: Second Place                                                                                    April 2023
2ND SEOUL RG CHALLENGE CUP(Ribbon): Second Place                                                                     April 2023
The 2nd National Rhythmic Gymnastics Dream Tree Festival: Second place                                           October 2019
RHYTHMIC GYMNASTICS INDIVIDUAL CLUBS: First Place                                                                June 2022
The Best Runner Award                                                                                                                                    July 2019



### 4.8 (선택) Closing / Contact
- Minki Suh, minkisuh@caelumprep.com
- 이메일, 소셜 링크 등 마무리 섹션. 인트로와 대칭되는 미니멀한 타이포 중심 레이아웃.

---

## 5. 공통 디자인 시스템 기본값 (레퍼런스 관찰 전 임시값)

> 0번 섹션을 채우면 이 값들을 덮어씁니다. 우선은 아래 기본값으로 프로토타입을 만들어도 됩니다.

- **컬러**: 배경 `#F7F6F2`(오프화이트), 텍스트 `#111111`, 포인트 컬러 TODO(편집)
- **제목 폰트**: 세리프 계열, 자간 넓게, 굵기 얇게 (예: Google Fonts `Playfair Display` 또는 `Cormorant`)
- **본문 폰트**: 산세리프 (예: `Inter`, `Pretendard`)
- **여백**: 섹션 상하 패딩 최소 120px(데스크톱), 섹션 간 명확한 구분감
- **그리드**: 12컬럼 기준이되, 요소는 그리드에 정확히 맞추기보다 의도적으로 살짝 어긋나게 배치 (에디토리얼 느낌)
- **애니메이션**: 스크롤 진입 시 opacity 0→1 + translateY 20px→0, duration 0.6~0.8s, ease-out

---

## 6. 데이터 구조 (Cursor가 컴포넌트에 바인딩할 형식)

```json
{
  "intro": {
    "name": "이름",
    "tagline": "한 줄 소개 / 지원 전공",
    "bio": "짧은 자기소개",
    "heroImage": "/images/intro/hero.jpg"
  },
  "academics": {
    "gpa": "4.0/4.0",
    "testScores": [{ "name": "SAT", "score": "1500" }],
    "courses": ["AP Calculus BC", "AP Physics C"]
  },
  "activities": [
    {
      "title": "활동명",
      "org": "소속",
      "period": "2023.03 - 2024.02",
      "role": "역할",
      "description": "성과 중심 설명",
      "media": ["/images/activities/1.jpg"]
    }
  ],
  "projects": [
    {
      "title": "프로젝트명",
      "period": "2024.03 - 2024.06",
      "role": "팀장 / 데이터 분석 담당",
      "tools": ["Python", "React"],
      "summary": "목표-과정-결과 요약",
      "media": ["/images/projects/1.jpg"],
      "link": "https://..."
    }
  ],
  "sportsVolunteer": [
    {
      "type": "sports",
      "title": "종목/분야명",
      "org": "소속",
      "period": "기간",
      "role": "직책",
      "result": "성과/내용",
      "media": ["/images/sports/1.jpg"]
    }
  ],
  "research": [
    {
      "title": "연구 주제",
      "institution": "기관/지도교수",
      "period": "기간",
      "abstract": "연구 요약",
      "publication": "저널/학회명, 날짜",
      "link": "https://...",
      "media": ["/images/research/1.jpg"]
    }
  ],
  "honors": [
    {
      "type": "honor",
      "title": "수상명/자격증명",
      "issuer": "수여/발급 기관",
      "date": "날짜",
      "grade": "등급/점수",
      "media": ["/images/honors/1.jpg"]
    }
  ]
}
```

---

## 7. Cursor 실행 지시 (이 문서 하단을 그대로 프롬프트로 사용)

```
이 마크다운 파일(portfolio-website-spec.md) 전체를 읽고,
0번 섹션의 디자인 레퍼런스 관찰 내용을 최우선 스타일 기준으로 삼아
React + Vite + Tailwind CSS 기반의 정적 프로토타입을 만들어줘.

요구사항:
1. 3번 섹션의 전체 구조와 4번 섹션의 섹션별 레이아웃 지시를 그대로 반영
2. 6번 섹션의 JSON 데이터 구조를 data/portfolio.json으로 만들고, 컴포넌트는 이 데이터를 불러와 렌더링
3. 각 섹션은 개별 컴포넌트 파일로 분리 (components/sections/*.tsx)
4. Framer Motion으로 스크롤 진입 애니메이션 적용 (5번 섹션 기본값 참고)
5. 이미지는 우선 플레이스홀더(회색 박스 + 파일 경로 텍스트)로 처리
6. 반응형(데스크톱/모바일) 기본 대응
7. 완성 후 실행 방법(npm install, npm run dev)을 알려줘
```

---

## 8. 다음 단계 체크리스트

- [ ] 0번 섹션 표를 실제 레퍼런스 사이트를 보며 채우기 (스크린샷 첨부 권장)
- [ ] Resume에서 각 섹션 실제 항목 정리 → 6번 데이터 구조에 채워 넣기
- [ ] 섹션별 이미지/영상 소스 준비
- [ ] 위 7번 프롬프트를 Cursor에 입력해 1차 프로토타입 생성
- [ ] 생성된 프로토타입을 레퍼런스 사이트와 비교하며 세부 스타일 조정 요청
