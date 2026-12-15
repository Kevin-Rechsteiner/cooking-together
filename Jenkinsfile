// Pipeline für Cooking Together (Multibranch-Pipeline in Jenkins).
// Aufbau nach dem Beispiel aus dem Unterricht (LU02, LU03).
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timeout(time: 10, unit: 'MINUTES')
    }

    environment {
        PROJECT_NAME = 'cooking-together'
        // Die Webseite läuft auf dem Klassenserver unter /projects/<Projekt>/<Branch>.
        BASE_URL     = "/projects/${PROJECT_NAME}/${BRANCH_NAME}"
        TARGET_DIR   = "/var/jenkins_home/projects/${PROJECT_NAME}/${BRANCH_NAME}"
        SONAR_SCANNER_OPTS = '-Xmx512m'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                dir('frontend') {
                    sh '''
                        node --version
                        npm ci
                    '''
                }
            }
        }

        stage('Code Quality Checks') {
            steps {
                dir('frontend') {
                    sh '''
                        npm run format-check
                        npm run lint-check
                        npm run typecheck
                    '''
                }
            }
        }

        stage('Unit Tests') {
            steps {
                dir('frontend') {
                    sh 'npm run test-coverage'
                }
            }
        }

        stage('SonarQube Analysis') {
            when {
                branch 'develop'
            }
            steps {
                script {
                    def scannerHome = tool 'sonar-scanner'
                    withSonarQubeEnv('SonarQube') {
                        sh "${scannerHome}/bin/sonar-scanner -Dsonar.projectKey=${PROJECT_NAME}"
                    }
                }
            }
        }

        stage('Build Web') {
            steps {
                dir('frontend') {
                    sh 'EXPO_BASE_URL="$BASE_URL" npm run build'
                }
            }
        }

        stage('Deploy Web') {
            when {
                anyOf {
                    branch 'master'
                    branch 'develop'
                }
            }
            steps {
                sh '''
                    echo "Deploying web to ${TARGET_DIR}"
                    mkdir -p "${TARGET_DIR}"
                    rm -rf "${TARGET_DIR}"/*
                    cp -r frontend/dist/* "${TARGET_DIR}"/
                '''
            }
        }
    }

    post {
        always {
            deleteDir()
        }
    }
}
