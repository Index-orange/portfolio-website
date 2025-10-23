        const portfolioData = {
            about: {
                title: "Whoami",
                content: `
                    <p style="color: #ccc; line-height: 1.6; margin-bottom: 20px;">Hi, I'm Jamie, a cybersecurity student at the <span id="UOG">University of Gloucestershire</span>. My core interests lie in network security, exploit development, digital forensics, and malware analysis.</p>
                    <p style="color: #ccc; line-height: 1.6; margin-bottom: 20px;">From complex <span id="NSA">NSA</span> exploits such as <span id="EternalBlue">EternalBlue</span> and <span id="EternalRomance">EternalRomance</span> to simple social engineering techniques leveraged by <span id="LazarusGroup">Lazarus Group</span>, its always fascinated me how attackers can exploit, infiltrate and compromise systems designed to be impenetrable.</p>
                    <p style="color: #ccc; line-height: 1.6; margin-bottom: 20px;">This fascination drove me to explore how such feats are achieved at a fundamental level, ultimately leading me to pursue cyber security.</p>
                    <p style="color: #ccc; line-height: 1.6; margin-bottom: 20px;">Throughout my degree, I aim to sharpen my skills in exploit development and work toward earning certifications such as CompTIA Network+, CompTIA Security+, CCNP, and OSCP.</p>
                `
            },
            projects: {
                title: "Featured Projects",
                content: `
                    <div class="project-item">
                        <div class="project-title">Multi-threaded TCP Chat Server & Client</div>
                        <div class="project-description">A windows-based TCP server/client that allows messaging between multiple clients on a network, users can create a username and speak to other users at real time, the server will also record what users are saying and at what time. </div>
                        <div class="project-tech">
                            <span class="tech-tag">C++</span>
                            <span class="tech-tag">Windows</span>
                            <span class="tech-tag">Socket Programming</span>
                            <span class="tech-tag">CLI</span>

                        </div>
                    </div>
                    <div class="project-item">
                        <div class="project-title">Facial Detection using YuNet</div>
                        <div class="project-description">A facial detection program that uses the Yunet convolutional neural network to identify and track faces in a frame, the application also displays total faces as well as highlight them using a box.</div>
                        <div class="project-tech">
                            <span class="tech-tag">C++</span>
                            <span class="tech-tag">YuNet</span>
                            <span class="tech-tag">OpenCV</span>
                        </div>
                    </div>
                    <a href="https://github.com/Index-orange/" id="github_profile">View GitHub Projects</a>
                `
            },
            Experience: {
                title: "Professional Experience",
                content: `
                    <div class="timeline-container">
                        <div class="timeline-line"></div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-date">June 2024 - Present</div>
                                <div class="timeline-title">Cybersecurity Intern</div>
                                <div class="timeline-company">TechSecure Solutions</div>
                                <div class="timeline-description">
                                    Assisted in conducting penetration testing and vulnerability assessments for client networks. Gained hands-on experience with industry-standard security tools and methodologies while supporting the security team in incident response activities.
                                </div>
                                <div class="timeline-tech">
                                    <span class="timeline-tech-tag">Penetration Testing</span>
                                    <span class="timeline-tech-tag">Vulnerability Assessment</span>
                                    <span class="timeline-tech-tag">Incident Response</span>
                                </div>
                            </div>
                            <div class="timeline-icon">🛡️</div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-date">September 2023 - May 2024</div>
                                <div class="timeline-title">IT Support Technician</div>
                                <div class="timeline-company">University of Gloucestershire</div>
                                <div class="timeline-description">
                                    Provided technical support to students and faculty, troubleshooting network connectivity issues and maintaining campus IT infrastructure. Developed strong problem-solving skills and gained experience with enterprise-level security protocols.
                                </div>
                                <div class="timeline-tech">
                                    <span class="timeline-tech-tag">Network Troubleshooting</span>
                                    <span class="timeline-tech-tag">System Administration</span>
                                    <span class="timeline-tech-tag">Help Desk Support</span>
                                </div>
                            </div>
                            <div class="timeline-icon">💻</div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-date">January 2024 - April 2024</div>
                                <div class="timeline-title">Research Assistant</div>
                                <div class="timeline-company">Cybersecurity Research Lab</div>
                                <div class="timeline-description">
                                    Collaborated on research projects focused on malware analysis and threat intelligence. Assisted in analyzing APT groups' tactics and techniques, contributing to academic publications on emerging cybersecurity threats.
                                </div>
                                <div class="timeline-tech">
                                    <span class="timeline-tech-tag">Malware Analysis</span>
                                    <span class="timeline-tech-tag">Threat Intelligence</span>
                                    <span class="timeline-tech-tag">Research</span>
                                </div>
                            </div>
                            <div class="timeline-icon">🔬</div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-date">August 2023 - December 2023</div>
                                <div class="timeline-title">Security Analyst Trainee</div>
                                <div class="timeline-company">CyberGuard Industries</div>
                                <div class="timeline-description">
                                    Participated in comprehensive security training program covering SIEM tools, threat detection, and incident response procedures. Gained foundational knowledge in security operations center (SOC) activities and log analysis.
                                </div>
                                <div class="timeline-tech">
                                    <span class="timeline-tech-tag">SIEM</span>
                                    <span class="timeline-tech-tag">Threat Detection</span>
                                    <span class="timeline-tech-tag">Log Analysis</span>
                                </div>
                            </div>
                            <div class="timeline-icon">🔍</div>
                        </div>
                    </div>
                `
            },
            skills: {
                title: "Technical Skills",
                content: `
                    <div class="project-item">
                        <div class="project-title">Network Security</div>
                        <div class="project-description">Proficient in network protocols, firewall configuration, and intrusion detection systems. Experience with Wireshark for packet analysis and network troubleshooting.</div>
                        <div class="project-tech">
                            <span class="tech-tag">Cisco Packet Tracer</span>
                            <span class="tech-tag">Wireshark</span>
                            <span class="tech-tag">pfSense</span>
                        </div>
                    </div>
                    <div class="project-item">
                        <div class="project-title">Penetration Testing</div>
                        <div class="project-description">Familiar with ethical hacking methodologies and tools for vulnerability assessment and penetration testing of web applications and networks.</div>
                        <div class="project-tech">
                            <span class="tech-tag">Kali Linux</span>
                            <span class="tech-tag">Metasploit</span>
                            <span class="tech-tag">Burp Suite</span>
                            <span class="tech-tag">Nmap</span>
                        </div>
                    </div>
                    <div class="project-item">
                        <div class="project-title">Programming & Scripting</div>
                        <div class="project-description">Strong foundation in multiple programming languages with focus on security-oriented development and automation scripting.</div>
                        <div class="project-tech">
                            <span class="tech-tag">Python</span>
                            <span class="tech-tag">C++</span>
                            <span class="tech-tag">Bash</span>
                            <span class="tech-tag">PowerShell</span>
                        </div>
                    </div>
                `
            }
        };