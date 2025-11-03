 // ========================================
        // UNIVERSITY DATABASE
        // ========================================
        
        // 🎓 ELECTRICAL ENGINEERING UNIVERSITIES (10)
        const electricalUniversities = [
            {
                name: "NED University of Engineering & Technology",
                department: "Electrical Engineering",
                internationalMOUs: "50+ MOUs with universities in USA, UK, Germany, China",
                opportunitiesLevel: "High",
                latestEvents: "IEEE Conference 2024, Tech Expo, Robotics Competition",
                globalRanking: "#801-1000 (QS Rankings)",
                localRanking: "#3 in Pakistan",
                placementRatio: "85% placement within 6 months",
                studentFeedback: "Excellent practical training and lab facilities",
                campusLife: "Active student societies, sports events, technical clubs",
                events: "Annual cultural festival, hackathons, industry visits",
                note: "Best choice for hands-on electrical engineering with strong industry connections"
            },
            {
                name: "NUST - National University of Sciences & Technology",
                department: "Electrical Engineering",
                internationalMOUs: "100+ MOUs globally including MIT, Stanford collaborations",
                opportunitiesLevel: "High",
                latestEvents: "International Energy Summit, Smart Grid Workshop",
                globalRanking: "#315 (QS Rankings)",
                localRanking: "#1 in Pakistan",
                placementRatio: "92% placement rate",
                studentFeedback: "Top-tier research facilities and competitive environment",
                campusLife: "Modern campus, sports complex, diverse clubs",
                events: "NUST Olympics, Tech Talks, Innovation Challenge",
                note: "Premier choice for research-oriented electrical engineering students"
            },
            {
                name: "GIKI - Ghulam Ishaq Khan Institute",
                department: "Electrical Engineering",
                internationalMOUs: "40+ international partnerships",
                opportunitiesLevel: "High",
                latestEvents: "Power Systems Conference, Renewable Energy Expo",
                globalRanking: "#651-700",
                localRanking: "#4 in Pakistan",
                placementRatio: "88% placement",
                studentFeedback: "Rigorous academics with beautiful campus setting",
                campusLife: "Serene mountain campus, strong brotherhood culture",
                events: "Annual cultural night, sports galas, tech competitions",
                note: "Perfect for students seeking disciplined academic environment with nature"
            },
            {
                name: "FAST-NUCES Karachi",
                department: "Electrical Engineering",
                internationalMOUs: "35+ MOUs with tech universities",
                opportunitiesLevel: "Medium",
                latestEvents: "Embedded Systems Workshop, IoT Hackathon",
                globalRanking: "#801-1000",
                localRanking: "#5 in Pakistan",
                placementRatio: "80% placement",
                studentFeedback: "Strong focus on electronics and embedded systems",
                campusLife: "Urban campus, tech-focused culture, active societies",
                events: "Procom (tech festival), sports week, coding competitions",
                note: "Great for embedded systems and electronics enthusiasts"
            },
            {
                name: "LUMS - Lahore University of Management Sciences",
                department: "Electrical Engineering",
                internationalMOUs: "60+ global partnerships",
                opportunitiesLevel: "High",
                latestEvents: "AI & Machine Learning Summit, Entrepreneurship Fair",
                globalRanking: "#601-650",
                localRanking: "#2 in Pakistan",
                placementRatio: "90% placement with high packages",
                studentFeedback: "Interdisciplinary approach, excellent faculty",
                campusLife: "Vibrant campus life, arts & culture, diverse student body",
                events: "Olympiad, music concerts, business competitions",
                note: "Best for students wanting mix of engineering and entrepreneurship"
            },
            {
                name: "UET Lahore",
                department: "Electrical Engineering",
                internationalMOUs: "45+ international collaborations",
                opportunitiesLevel: "Medium",
                latestEvents: "Power Electronics Symposium, Industrial Automation Fair",
                globalRanking: "#801-1000",
                localRanking: "#6 in Pakistan",
                placementRatio: "75% placement",
                studentFeedback: "Traditional engineering excellence, strong alumni network",
                campusLife: "Historic campus, traditional environment, sports facilities",
                events: "Engineering week, cultural fest, sports tournaments",
                note: "Ideal for traditional engineering education with proven track record"
            },
            {
                name: "COMSATS Islamabad",
                department: "Electrical Engineering",
                internationalMOUs: "55+ MOUs worldwide",
                opportunitiesLevel: "Medium",
                latestEvents: "Telecommunications Workshop, Signal Processing Conference",
                globalRanking: "#1001-1200",
                localRanking: "#7 in Pakistan",
                placementRatio: "78% placement",
                studentFeedback: "Good research opportunities, affordable fees",
                campusLife: "Multiple campuses, balanced academic and social life",
                events: "Softec (tech festival), sports gala, career fairs",
                note: "Budget-friendly option with solid engineering program"
            },
            {
                name: "PIEAS - Pakistan Institute of Engineering & Applied Sciences",
                department: "Electrical Engineering",
                internationalMOUs: "30+ partnerships in nuclear & energy sectors",
                opportunitiesLevel: "High",
                latestEvents: "Nuclear Energy Symposium, Power Systems Workshop",
                globalRanking: "#1201-1400",
                localRanking: "#8 in Pakistan",
                placementRatio: "82% placement in energy sector",
                studentFeedback: "Specialized in energy and nuclear engineering",
                campusLife: "Secure campus, focused academic environment",
                events: "Science exhibitions, technical seminars, sports events",
                note: "Perfect for students interested in power and energy sectors"
            },
            {
                name: "Bahria University",
                department: "Electrical Engineering",
                internationalMOUs: "25+ international agreements",
                opportunitiesLevel: "Medium",
                latestEvents: "Defense Technology Expo, Maritime Systems Conference",
                globalRanking: "#1401-1600",
                localRanking: "#10 in Pakistan",
                placementRatio: "70% placement",
                studentFeedback: "Strong emphasis on defense electronics",
                campusLife: "Disciplined environment, maritime theme, sports complex",
                events: "Naval week, cultural festival, tech exhibitions",
                note: "Good choice for defense and maritime technology enthusiasts"
            },
            {
                name: "Air University",
                department: "Electrical Engineering",
                internationalMOUs: "20+ MOUs with aviation technology institutes",
                opportunitiesLevel: "Medium",
                latestEvents: "Aerospace Electronics Workshop, Avionics Conference",
                globalRanking: "#1601-1800",
                localRanking: "#12 in Pakistan",
                placementRatio: "72% placement",
                studentFeedback: "Focus on avionics and aerospace electronics",
                campusLife: "Aviation-themed campus, disciplined structure",
                events: "Air show visits, tech seminars, sports competitions",
                note: "Ideal for students passionate about aviation electronics"
            }
        ];

        // 💻 COMPUTER SCIENCE UNIVERSITIES (10)
        const computerScienceUniversities = [
            {
                name: "FAST-NUCES Karachi",
                department: "Computer Science",
                internationalMOUs: "40+ MOUs with tech giants like Microsoft, IBM",
                opportunitiesLevel: "High",
                latestEvents: "Procom Tech Festival, AI Hackathon, Google Developer Days",
                globalRanking: "#801-1000",
                localRanking: "#1 in CS Pakistan",
                placementRatio: "95% placement in top tech companies",
                studentFeedback: "Best CS program in Pakistan, tough but rewarding",
                campusLife: "Tech-centric culture, active coding clubs, competitive environment",
                events: "Procom (biggest tech fest), coding marathons, startup weekends",
                note: "Top choice for serious CS students aiming for tech giants"
            },
            {
                name: "NUST Islamabad",
                department: "Computer Science",
                internationalMOUs: "80+ global tech partnerships",
                opportunitiesLevel: "High",
                latestEvents: "IEEE Conference, Cyber Security Summit, Startup Pitch",
                globalRanking: "#315",
                localRanking: "#2 in CS Pakistan",
                placementRatio: "93% placement",
                studentFeedback: "Research-oriented, excellent faculty, great facilities",
                campusLife: "Modern campus, vibrant societies, sports complex",
                events: "NUST Olympiad, tech talks, cultural festivals",
                note: "Perfect for research and innovation-focused CS students"
            },
            {
                name: "LUMS Lahore",
                department: "Computer Science",
                internationalMOUs: "70+ partnerships including Silicon Valley connections",
                opportunitiesLevel: "High",
                latestEvents: "Startup Incubation Program, AI Summit, Tech Talks",
                globalRanking: "#601-650",
                localRanking: "#3 in CS Pakistan",
                placementRatio: "92% placement with highest packages",
                studentFeedback: "Entrepreneurial culture, world-class faculty",
                campusLife: "Most vibrant campus life, arts & music, diverse students",
                events: "Olympiad, concerts, business competitions, hackathons",
                note: "Best for students wanting startup culture and innovation"
            },
            {
                name: "GIKI",
                department: "Computer Science",
                internationalMOUs: "35+ tech partnerships",
                opportunitiesLevel: "High",
                latestEvents: "Machine Learning Workshop, Game Development Jam",
                globalRanking: "#651-700",
                localRanking: "#4 in CS Pakistan",
                placementRatio: "89% placement",
                studentFeedback: "Rigorous curriculum, beautiful campus",
                campusLife: "Mountain setting, close-knit community, balanced life",
                events: "Cultural night, sports tournaments, tech competitions",
                note: "Great for students seeking peaceful study environment"
            },
            {
                name: "COMSATS Islamabad",
                department: "Computer Science",
                internationalMOUs: "50+ international collaborations",
                opportunitiesLevel: "Medium",
                latestEvents: "Softec (Tech Festival), Web Development Bootcamp",
                globalRanking: "#1001-1200",
                localRanking: "#5 in CS Pakistan",
                placementRatio: "82% placement",
                studentFeedback: "Affordable, good faculty, practical focus",
                campusLife: "Multiple campuses, active societies, balanced academics",
                events: "Softec, career fairs, sports weeks",
                note: "Budget-friendly option with solid CS program"
            },
            {
                name: "IBA Karachi",
                department: "Computer Science",
                internationalMOUs: "45+ global partnerships",
                opportunitiesLevel: "High",
                latestEvents: "FinTech Summit, Data Science Competition",
                globalRanking: "#701-750",
                localRanking: "#6 in CS Pakistan",
                placementRatio: "90% placement in finance & tech",
                studentFeedback: "Business + Tech combination, professional environment",
                campusLife: "Professional culture, city campus, networking events",
                events: "Business competitions, tech talks, sports tournaments",
                note: "Perfect for CS students interested in business applications"
            },
            {
                name: "UET Lahore",
                department: "Computer Science",
                internationalMOUs: "40+ tech collaborations",
                opportunitiesLevel: "Medium",
                latestEvents: "Software Engineering Conference, IoT Workshop",
                globalRanking: "#801-1000",
                localRanking: "#7 in CS Pakistan",
                placementRatio: "80% placement",
                studentFeedback: "Traditional education, strong alumni network",
                campusLife: "Historic campus, traditional environment, sports",
                events: "Engineering expo, cultural festivals, sports leagues",
                note: "Established institution with proven CS program"
            },
            {
                name: "ITU Punjab",
                department: "Computer Science",
                internationalMOUs: "30+ IT sector partnerships",
                opportunitiesLevel: "Medium",
                latestEvents: "Mobile App Development Workshop, UX Design Summit",
                globalRanking: "#1201-1400",
                localRanking: "#8 in CS Pakistan",
                placementRatio: "78% placement",
                studentFeedback: "Industry-focused, good internship opportunities",
                campusLife: "Modern IT-focused campus, tech clubs",
                events: "IT expo, hackathons, career fairs",
                note: "Good for students wanting immediate industry skills"
            },
            {
                name: "Bahria University",
                department: "Computer Science",
                internationalMOUs: "25+ tech partnerships",
                opportunitiesLevel: "Medium",
                latestEvents: "Cyber Security Workshop, Game Development Competition",
                globalRanking: "#1401-1600",
                localRanking: "#9 in CS Pakistan",
                placementRatio: "75% placement",
                studentFeedback: "Disciplined environment, defense tech focus",
                campusLife: "Structured campus life, sports facilities",
                events: "Tech festivals, cultural events, sports tournaments",
                note: "Suitable for students preferring structured environment"
            },
            {
                name: "Air University",
                department: "Computer Science",
                internationalMOUs: "20+ aviation tech MOUs",
                opportunitiesLevel: "Low",
                latestEvents: "Aviation Software Workshop, Simulation Development",
                globalRanking: "#1601-1800",
                localRanking: "#10 in CS Pakistan",
                placementRatio: "70% placement",
                studentFeedback: "Focus on aviation software, smaller batch size",
                campusLife: "Aviation-themed, disciplined structure",
                events: "Tech seminars, aviation exhibitions, sports",
                note: "Niche choice for aviation software enthusiasts"
            }
        ];

        // 🏥 MEDICAL UNIVERSITIES (10)
        const medicalUniversities = [
            {
                name: "Aga Khan University Hospital",
                department: "Medical",
                internationalMOUs: "100+ partnerships with Harvard, Johns Hopkins, Oxford",
                opportunitiesLevel: "High",
                latestEvents: "International Medical Conference, Surgery Workshop, Global Health Summit",
                globalRanking: "#201-250 (Medical Schools)",
                localRanking: "#1 in Pakistan",
                placementRatio: "100% residency placement worldwide",
                studentFeedback: "World-class facilities, best clinical exposure, tough but excellent",
                campusLife: "Professional environment, research culture, modern facilities",
                events: "Medical conferences, research symposiums, health awareness camps",
                note: "Premium choice for aspiring doctors seeking international standards"
            },
            {
                name: "Dow University of Health Sciences",
                department: "Medical",
                internationalMOUs: "60+ international medical collaborations",
                opportunitiesLevel: "High",
                latestEvents: "Cardiology Summit, Public Health Conference, Surgical Innovation Fair",
                globalRanking: "#401-450",
                localRanking: "#2 in Pakistan",
                placementRatio: "95% placement in top hospitals",
                studentFeedback: "Extensive clinical exposure, large patient volume, practical learning",
                campusLife: "Busy teaching hospital environment, active medical societies",
                events: "Medical Olympics, health camps, research presentations",
                note: "Best for hands-on clinical experience with diverse patient cases"
            },
            {
                name: "Shifa International Hospital",
                department: "Medical",
                internationalMOUs: "45+ MOUs with international medical schools",
                opportunitiesLevel: "High",
                latestEvents: "Neurology Workshop, Pediatric Care Symposium",
                globalRanking: "#501-550",
                localRanking: "#3 in Pakistan",
                placementRatio: "92% residency placement",
                studentFeedback: "Modern facilities, excellent faculty, good work-life balance",
                campusLife: "Balanced academic and social life, supportive environment",
                events: "Cultural nights, sports events, medical conferences",
                note: "Great option for quality medical education with balanced campus life"
            },
            {
                name: "Jinnah Sindh Medical University",
                department: "Medical",
                internationalMOUs: "40+ partnerships",
                opportunitiesLevel: "Medium",
                latestEvents: "Emergency Medicine Training, Community Health Program",
                globalRanking: "#601-700",
                localRanking: "#4 in Pakistan",
                placementRatio: "88% placement",
                studentFeedback: "Strong public health focus, diverse patient exposure",
                campusLife: "Active student unions, cultural diversity, busy hospital",
                events: "Medical festivals, social work drives, sports tournaments",
                note: "Excellent for students interested in public health and community medicine"
            },
            {
                name: "Liaquat National Hospital",
                department: "Medical",
                internationalMOUs: "35+ international collaborations",
                opportunitiesLevel: "Medium",
                latestEvents: "Orthopedic Surgery Workshop, Trauma Care Training",
                globalRanking: "#701-800",
                localRanking: "#5 in Pakistan",
                placementRatio: "85% placement",
                studentFeedback: "Good surgical training, experienced faculty",
                campusLife: "Hospital-based learning, professional environment",
                events: "Medical seminars, health awareness campaigns",
                note: "Strong in surgical specialties and trauma medicine"
            },
            {
                name: "Khyber Medical University",
                department: "Medical",
                internationalMOUs: "30+ MOUs with regional medical schools",
                opportunitiesLevel: "Medium",
                latestEvents: "Tropical Medicine Conference, Rural Health Initiative",
                globalRanking: "#801-900",
                localRanking: "#6 in Pakistan",
                placementRatio: "82% placement",
                studentFeedback: "Focus on regional health issues, affordable fees",
                campusLife: "Close community, traditional values, supportive faculty",
                events: "Medical camps, cultural festivals, sports events",
                note: "Good choice for students wanting to serve underserved communities"
            },
            {
                name: "CMH Lahore Medical College",
                department: "Medical",
                internationalMOUs: "25+ military hospital partnerships",
                opportunitiesLevel: "Medium",
                latestEvents: "Military Medicine Workshop, Combat Casualty Care",
                globalRanking: "#901-1000",
                localRanking: "#7 in Pakistan",
                placementRatio: "80% placement in army hospitals",
                studentFeedback: "Disciplined environment, military hospital exposure",
                campusLife: "Structured campus life, military discipline, good facilities",
                events: "Military parades, medical seminars, sports competitions",
                note: "Ideal for students interested in military medicine"
            },
            {
                name: "Baqai Medical University",
                department: "Medical",
                internationalMOUs: "20+ international partnerships",
                opportunitiesLevel: "Low",
                latestEvents: "Dental Surgery Workshop, Pharmacy Innovation Fair",
                globalRanking: "#1001-1200",
                localRanking: "#8 in Pakistan",
                placementRatio: "75% placement",
                studentFeedback: "Multiple health sciences programs, smaller batch size",
                campusLife: "Quiet campus, focused study environment",
                events: "Health awareness weeks, cultural programs",
                note: "Suitable for students preferring smaller class sizes"
            },
            {
                name: "Ziauddin University",
                department: "Medical",
                internationalMOUs: "22+ medical collaborations",
                opportunitiesLevel: "Medium",
                latestEvents: "Radiology Workshop, Medical Imaging Conference",
                globalRanking: "#1201-1400",
                localRanking: "#9 in Pakistan",
                placementRatio: "78% placement",
                studentFeedback: "Good diagnostic facilities, modern equipment",
                campusLife: "Urban campus, balanced academics and activities",
                events: "Medical exhibitions, sports weeks, cultural nights",
                note: "Good for diagnostic medicine and imaging specialties"
            },
            {
                name: "Hamdard University",
                department: "Medical",
                internationalMOUs: "18+ partnerships in traditional medicine",
                opportunitiesLevel: "Low",
                latestEvents: "Herbal Medicine Symposium, Pharmacy Research Conference",
                globalRanking: "#1401-1600",
                localRanking: "#10 in Pakistan",
                placementRatio: "72% placement",
                studentFeedback: "Unique focus on traditional and modern medicine blend",
                campusLife: "Traditional setting, pharmacy focus, research opportunities",
                events: "Research presentations, health camps, cultural events",
                note: "Unique option for students interested in pharmaceutical sciences"
            }
        ];

        // ========================================
        // AI LOGIC - NATURAL LANGUAGE PROCESSING
        // ========================================

        function analyzeUserInput(input) {
            const lowerInput = input.toLowerCase();
            
            // Determine department
            let department = null;
            if (lowerInput.includes('electrical') || lowerInput.includes('power') || 
                lowerInput.includes('electronics') || lowerInput.includes('circuits') ||
                lowerInput.includes('energy')) {
                department = 'electrical';
            } else if (lowerInput.includes('computer') || lowerInput.includes('cs') || 
                       lowerInput.includes('software') || lowerInput.includes('programming') ||
                       lowerInput.includes('coding') || lowerInput.includes('it') ||
                       lowerInput.includes('tech') || lowerInput.includes('ai') ||
                       lowerInput.includes('data science')) {
                department = 'computer';
            } else if (lowerInput.includes('medical') || lowerInput.includes('medicine') || 
                       lowerInput.includes('doctor') || lowerInput.includes('mbbs') ||
                       lowerInput.includes('health') || lowerInput.includes('hospital')) {
                department = 'medical';
            }

            // Analyze preferences
            const preferences = {
                highPlacement: lowerInput.includes('placement') || lowerInput.includes('job') || 
                              lowerInput.includes('career') || lowerInput.includes('salary'),
                campusLife: lowerInput.includes('campus life') || lowerInput.includes('fun') || 
                           lowerInput.includes('social') || lowerInput.includes('events') ||
                           lowerInput.includes('activities') || lowerInput.includes('fest'),
                research: lowerInput.includes('research') || lowerInput.includes('innovation') ||
                         lowerInput.includes('phd') || lowerInput.includes('publication'),
                serious: lowerInput.includes('serious') || lowerInput.includes('study') || 
                        lowerInput.includes('academic') || lowerInput.includes('focus'),
                affordable: lowerInput.includes('affordable') || lowerInput.includes('cheap') ||
                           lowerInput.includes('budget') || lowerInput.includes('fee'),
                topRanked: lowerInput.includes('top') || lowerInput.includes('best') ||
                          lowerInput.includes('rank') || lowerInput.includes('prestigious'),
                international: lowerInput.includes('international') || lowerInput.includes('global') ||
                              lowerInput.includes('abroad') || lowerInput.includes('foreign')
            };

            return { department, preferences };
        }

        function scoreUniversity(uni, preferences) {
            let score = 0;

            // Placement preference
            if (preferences.highPlacement) {
                const placementMatch = uni.placementRatio.match(/(\d+)%/);
                if (placementMatch) {
                    score += parseInt(placementMatch[1]) / 10;
                }
            }

            // Campus life preference
            if (preferences.campusLife) {
                if (uni.campusLife.toLowerCase().includes('vibrant') || 
                    uni.campusLife.toLowerCase().includes('active') ||
                    uni.events.toLowerCase().includes('festival')) {
                    score += 15;
                }
            }

            // Research preference
            if (preferences.research) {
                if (uni.opportunitiesLevel === 'High') score += 15;
                if (uni.studentFeedback.toLowerCase().includes('research')) score += 10;
            }

            // Serious study preference
            if (preferences.serious) {
                if (uni.campusLife.toLowerCase().includes('disciplined') ||
                    uni.campusLife.toLowerCase().includes('focused') ||
                    uni.campusLife.toLowerCase().includes('academic')) {
                    score += 15;
                }
            }

            // Affordable preference
            if (preferences.affordable) {
                if (uni.studentFeedback.toLowerCase().includes('affordable') ||
                    uni.note.toLowerCase().includes('budget')) {
                    score += 20;
                }
            }

            // Top ranked preference
            if (preferences.topRanked) {
                const rankingMatch = uni.localRanking.match(/#(\d+)/);
                if (rankingMatch) {
                    const rank = parseInt(rankingMatch[1]);
                    score += (15 - rank); // Higher score for better ranks
                }
            }

            // International preference
            if (preferences.international) {
                const mouMatch = uni.internationalMOUs.match(/(\d+)\+/);
                if (mouMatch) {
                    score += parseInt(mouMatch[1]) / 5;
                }
            }

            return score;
        }

        function recommendUniversities(input) {
            const analysis = analyzeUserInput(input);
            
            if (!analysis.department) {
                return {
                    success: false,
                    message: "I couldn't determine which field you're interested in. Please mention whether you want Electrical Engineering, Computer Science, or Medical universities."
                };
            }

            // Get appropriate university list
            let universities = [];
            if (analysis.department === 'electrical') {
                universities = [...electricalUniversities];
            } else if (analysis.department === 'computer') {
                universities = [...computerScienceUniversities];
            } else if (analysis.department === 'medical') {
                universities = [...medicalUniversities];
            }

            // Score and sort universities
            universities.forEach(uni => {
                uni.score = scoreUniversity(uni, analysis.preferences);
            });

            universities.sort((a, b) => b.score - a.score);

            // Return top 5
            return {
                success: true,
                universities: universities.slice(0, 5),
                department: analysis.department,
                preferences: analysis.preferences
            };
        }

        // ========================================
        // UI FUNCTIONS
        // ========================================

        function addMessage(content, isBot = false) {
            const chatContainer = document.getElementById('chatContainer');
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${isBot ? 'bot-message' : 'user-message'}`;
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            contentDiv.innerHTML = content;
            
            messageDiv.appendChild(contentDiv);
            chatContainer.appendChild(messageDiv);
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }

        function createUniversityCard(uni) {
            return `
                <div class="university-card">
                    <div class="uni-header">
                        <h3>🎓 ${uni.name}</h3>
                        <span class="uni-badge">${uni.department}</span>
                    </div>
                    
                    <div class="uni-rankings">
                        <div class="ranking-item">
                            <span class="ranking-label">🌍 Global:</span>
                            <span>${uni.globalRanking}</span>
                        </div>
                        <div class="ranking-item">
                            <span class="ranking-label">🇵🇰 Local:</span>
                            <span>${uni.localRanking}</span>
                        </div>
                    </div>

                    <div class="uni-section">
                        <strong>💼 Placement Rate:</strong>
                        <p>${uni.placementRatio}</p>
                    </div>

                    <div class="uni-section">
                        <strong>🌐 International MOUs:</strong>
                        <p>${uni.internationalMOUs}</p>
                    </div>

                    <div class="uni-section">
                        <strong>🚀 Opportunities:</strong>
                        <span class="opportunity-badge ${uni.opportunitiesLevel.toLowerCase()}">${uni.opportunitiesLevel}</span>
                    </div>

                    <div class="uni-section">
                        <strong>🎉 Latest Events:</strong>
                        <p>${uni.latestEvents}</p>
                    </div>

                    <div class="uni-section">
                        <strong>🏛️ Campus Life:</strong>
                        <p>${uni.campusLife}</p>
                    </div>

                    <div class="uni-section">
                        <strong>📚 Student Feedback:</strong>
                        <p>${uni.studentFeedback}</p>
                    </div>

                    <div class="ai-note">
                        <strong>🤖 AI Recommendation:</strong>
                        <p>${uni.note}</p>
                    </div>
                </div>
            `;
        }

        function handleUserInput() {
            const input = document.getElementById('userInput');
            const userMessage = input.value.trim();

            if (!userMessage) {
                return;
            }

            // Add user message
            addMessage(`<p>${userMessage}</p>`, false);
            input.value = '';

            // Show typing indicator
            setTimeout(() => {
                const result = recommendUniversities(userMessage);

                if (!result.success) {
                    addMessage(`<p>${result.message}</p>`, true);
                    return;
                }

                // Create response
                let response = `<p>Great! Based on your requirements, here are the top 5 <strong>${result.department === 'electrical' ? 'Electrical Engineering' : result.department === 'computer' ? 'Computer Science' : 'Medical'}</strong> universities I recommend:</p>`;
                
                result.universities.forEach((uni, index) => {
                    response += createUniversityCard(uni);
                });

                response += `<p style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 8px;">💡 <strong>Tip:</strong> You can ask me about different fields or specific preferences anytime!</p>`;

                addMessage(response, true);
            }, 500);
        }

        // Enter key support
        document.getElementById('userInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleUserInput();
            }
        });
        function analyzeUserInput(input) {
    const lowerInput = input.toLowerCase();

    // Determine department with priority to avoid false matches
    let department = null;

    // 🏥 Medical — check first to avoid "tech"/"it" conflict
    if (
        lowerInput.includes('medical') ||
        lowerInput.includes('medicine') ||
        lowerInput.includes('doctor') ||
        lowerInput.includes('mbbs') ||
        lowerInput.includes('health') ||
        lowerInput.includes('hospital')
    ) {
        department = 'medical';
    }
    // ⚡ Electrical Engineering
    else if (
        lowerInput.includes('electrical') ||
        lowerInput.includes('power') ||
        lowerInput.includes('electronics') ||
        lowerInput.includes('circuits') ||
        lowerInput.includes('energy') ||
        lowerInput.includes('engineering')
    ) {
        department = 'electrical';
    }
    // 💻 Computer Science
    else if (
        lowerInput.includes('computer') ||
        lowerInput.includes('cs') ||
        lowerInput.includes('software') ||
        lowerInput.includes('programming') ||
        lowerInput.includes('coding') ||
        lowerInput.includes('it ') ||        // add space to avoid matching words like "hospital"
        lowerInput.includes(' ai') ||        // avoid partial word match
        lowerInput.includes('data science') ||
        lowerInput.includes('tech ')
    ) {
        department = 'computer';
    }

    // Analyze preferences
    const preferences = {
        highPlacement:
            lowerInput.includes('placement') ||
            lowerInput.includes('job') ||
            lowerInput.includes('career') ||
            lowerInput.includes('salary'),
        campusLife:
            lowerInput.includes('campus life') ||
            lowerInput.includes('fun') ||
            lowerInput.includes('social') ||
            lowerInput.includes('events') ||
            lowerInput.includes('activities') ||
            lowerInput.includes('fest'),
        research:
            lowerInput.includes('research') ||
            lowerInput.includes('innovation') ||
            lowerInput.includes('phd') ||
            lowerInput.includes('publication'),
        serious:
            lowerInput.includes('serious') ||
            lowerInput.includes('study') ||
            lowerInput.includes('academic') ||
            lowerInput.includes('focus'),
        affordable:
            lowerInput.includes('affordable') ||
            lowerInput.includes('cheap') ||
            lowerInput.includes('budget') ||
            lowerInput.includes('fee'),
        topRanked:
            lowerInput.includes('top') ||
            lowerInput.includes('best') ||
            lowerInput.includes('rank') ||
            lowerInput.includes('prestigious'),
        international:
            lowerInput.includes('international') ||
            lowerInput.includes('global') ||
            lowerInput.includes('abroad') ||
            lowerInput.includes('foreign'),
    };

    return { department, preferences };
}
