from flask import Flask, render_template, request, jsonify
from utils.gemini_client import get_gemini_response
import json

app = Flask(__name__)

# Load rule-based Q&A from faq.json
with open('dialogs/faq.json', 'r', encoding='utf-8') as f:
    RULE_BASED_RESPONSES = json.load(f)

def check_rule_based(question):
    question_lower = question.lower()
    keywords_map = {
        "menstrual pain": ["period pain", "menstrual pain", "cramps", "period hurt", "pain"],
        "nutrition": ["nutrition", "diet", "food", "eat healthy"],
        "mental health": ["mental health", "stress", "anxiety", "depression", "mental wellness"],
        "symptom checking": ["symptom", "symptoms", "check symptoms", "health issue"]
    }
    for topic, keywords in keywords_map.items():
        if any(keyword in question_lower for keyword in keywords):
            return RULE_BASED_RESPONSES.get(topic)
    return None

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    user_input = request.json.get('message')

    # Try rule-based first
    response = check_rule_based(user_input)
    if response:
        return jsonify({'reply': response})

    # Else call Gemini API
    ai_response = get_gemini_response(user_input)
    return jsonify({'reply': ai_response})

if __name__ == '__main__':
    app.run(debug=True)
