pipeline {
    agent any

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/anuradax/hello-jenkins.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t hello-jenkins .'
            }
        }

        stage('Deploy Docker Container') {
            steps {
                sh '''
                docker stop hello-jenkins || true
                docker rm hello-jenkins || true
                docker run -d -p 3000:3000 --name hello-jenkins hello-jenkins
                '''
            }
        }
    }
}