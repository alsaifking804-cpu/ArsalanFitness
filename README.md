<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Arsalan Fitness</title>
    <style>
        /* Global Styles */
        body {
            margin: 0;
            font-family: 'Arial', sans-serif;
            background-color: #111;
            color: #fff;
        }

        a {
            text-decoration: none;
            color: inherit;
        }

        /* Header */
        header {
            background-color: #000;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        header .logo {
            font-size: 28px;
            font-weight: bold;
            color: #e60000;
        }

        nav a {
            margin-left: 20px;
            font-size: 18px;
            color: #fff;
        }

        nav a:hover {
            color: #e60000;
        }

        /* Hero Section */
        .hero {
            background: url('https://images.unsplash.com/photo-1605296867304-46d5465a13f1') no-repeat center center/cover;
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            position: relative;
        }

        .hero::after {
            content: "";
            position: absolute;
            top:0; left:0; right:0; bottom:0;
            background-color: rgba(0,0,0,0.6);
        }

        .hero-content {
            position: relative;
            z-index: 1;
        }

        .hero h1 {
            font-size: 60px;
            margin: 0;
            color: #e60000;
        }

        .hero p {
            font-size: 22px;
            margin: 20px 0;
        }

        .hero button {
            background-color: #e60000;
            color: #fff;
            padding: 15px 30px;
            font-size: 18px;
            border: none;
            cursor: pointer;
            margin: 10px;
            border-radius: 5px;
        }

        .hero button:hover {
            background-color: #ff1a1a;
        }

        /* Sections */
        section {
            padding: 80px 20px;
            text-align: center;
        }

        section h2 {
            font-size: 36px;
            margin-bottom: 40px;
            color: #e60000;
        }

        .features {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 40px;
        }

        .feature-card {
            background-color: #1a1a1a;
            padding: 30px;
            border-radius: 10px;
            width: 300px;
            transition: transform 0.3s;
        }

        .feature-card:hover {
            transform: translateY(-10px);
        }

        .feature-card img {
            width: 100%;
            border-radius: 10px;
            margin-bottom: 20px;
        }

        .feature-card h3 {
            font-size: 24px;
            margin-bottom: 10px;
        }

        .feature-card p {
            font-size: 16px;
            color: #ccc;
        }

        /* Footer */
        footer {
            background-color: #000;
            padding: 40px 20px;
            text-align: center;
        }

        footer p {
            margin: 5px 0;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .hero h1 {
                font-size: 40px;
            }

            .hero p {
                font-size: 18px;
            }

            .features {
                flex-direction: column;
                gap: 20px;
            }
        }
    </style>
</head>
<body>

    <!-- Header -->
    <header>
        <div class="logo">Arsalan Fitness</div>
        <nav>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-content">
            <h1>Arsalan Fitness</h1>
            <p>Power. Energy. Discipline. Motivation.</p>
            <button>Join Now</button>
            <button>Free Trial</button>
        </div>
    </section>

    <!-- About Section -->
    <section id="about">
        <h2>About Us</h2>
        <p>At Arsalan Fitness, we provide a high-energy gym environment for all fitness levels. Our clean, premium interior and state-of-the-art equipment ensure the ultimate workout experience. Motivational quotes, mirrors, and cinematic lighting keep you inspired to achieve your goals.</p>
    </section>

    <!-- Services Section -->
    <section id="services">
        <h2>Our Services</h2>
        <div class="features">
            <div class="feature-card">
                <img src="https://images.unsplash.com/photo-1599058917211-915f6b9d0d92" alt="Weight Training">
                <h3>Weight Training</h3>
                <p>Build strength and muscle with our advanced weight equipment and professional trainers.</p>
            </div>
            <div class="feature-card">
                <img src="https://images.unsplash.com/photo-1594737625785-17b0d13a5aef" alt="Cardio">
                <h3>Cardio Workouts</h3>
                <p>Boost your endurance and burn calories with our treadmills, ellipticals, and functional cardio zones.</p>
            </div>
            <div class="feature-card">
                <img src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1" alt="Functional Training">
                <h3>Functional Training</h3>
                <p>Improve strength, flexibility, and coordination through dynamic functional workouts.</p>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact">
        <h2>Contact Us</h2>
        <p>📞 +91 9900 9900</p>
        <p>🏢 123 Fitness Street, Your City</p>
        <p>Email: info@arsalanfitness.com</p>
    </section>

    <!-- Footer -->
    <footer>
        <p>&copy; 2025 Arsalan Fitness. All Rights Reserved.</p>
        <p>Follow us on Social Media: 
            <a href="#" style="color:#e60000;">Instagram</a> | 
            <a href="#" style="color:#e60000;">Facebook</a> | 
            <a href="#" style="color:#e60000;">Twitter</a>
        </p>
    </footer>

</body>
</html>
