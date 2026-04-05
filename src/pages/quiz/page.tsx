import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

interface Answers {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  q7: string;
  q8: string;
  q9: string;
  q10: string;
  q11: string;
}

export default function Quiz() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState<Answers>({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
    q6: '',
    q7: '',
    q8: '',
    q9: '',
    q10: '',
    q11: ''
  });
  const [error, setError] = useState('');

  const totalQuestions = 11;

  const handleAnswer = (question: keyof Answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [question]: value }));

    const qNumber = parseInt(question.replace('q', ''), 10);
    // Auto-advance for radio questions (not question 10 which is textarea)
    if (qNumber !== 10) {
      setTimeout(() => {
        if (qNumber < totalQuestions) {
          setCurrentQuestion(qNumber + 1);
        } else {
          handleSubmitRef.current();
        }
      }, 500);
    }
  };

  const handleSubmit = useCallback(async () => {
    const userName = localStorage.getItem('userName') || '';
    const userEmail = localStorage.getItem('userEmail') || '';

    const formData = new URLSearchParams();
    formData.append('nome', userName);
    formData.append('email', userEmail);
    formData.append('pergunta1', answers.q1);
    formData.append('pergunta2', answers.q2);
    formData.append('pergunta3', answers.q3);
    formData.append('pergunta4', answers.q4);
    formData.append('pergunta5', answers.q5);
    formData.append('pergunta6', answers.q6);
    formData.append('pergunta7', answers.q7);
    formData.append('pergunta8', answers.q8);
    formData.append('pergunta9', answers.q9);
    formData.append('pergunta10', answers.q10);
    formData.append('pergunta11', answers.q11);

    try {
      await fetch('FORM_SUBMIT_URL_PLACEHOLDER', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString()
      });
      navigate('/parabens');
    } catch (err) {
      console.error('Erro ao enviar:', err);
      navigate('/parabens');
    }
  }, [answers, navigate]);

  const handleSubmitRef = { current: handleSubmit };

  const handleNext = () => {
    const currentAnswer = answers[`q${currentQuestion}` as keyof Answers];
    if (!currentAnswer) {
      setError('Por favor, preencha antes de continuar');
      return;
    }

    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      setError('');
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
      setError('');
    }
  };

  const renderQuestion = () => {
    switch (currentQuestion) {
      case 1:
        return (
          <div key="q1" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=modern%20e-commerce%20shopping%20website%20interface%20on%20laptop%20screen%20showing%20online%20marketplace%20with%20products%20colorful%20vibrant%20professional%20photography%20clean%20background%20high%20quality%20commercial%20shot&width=600&height=400&seq=101&orientation=landscape"
                alt="Mercado Livre Interface"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Você já comprou alguma vez no Mercado Livre?
            </h2>
            <div className="space-y-3">
              {[
                'Sim, já comprei e gostei.',
                'Sim, já comprei, mas não gostei.',
                'Não, nunca comprei.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q1 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q1"
                    value={option}
                    checked={answers.q1 === option}
                    onChange={(e) => handleAnswer('q1', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q1 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q1 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div key="q2" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=user%20friendly%20website%20navigation%20menu%20interface%20design%20modern%20clean%20layout%20with%20categories%20and%20search%20bar%20professional%20web%20design%20high%20quality&width=600&height=400&seq=102&orientation=landscape"
                alt="Navegação do Site"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Como você avaliaria a navegação no site/app do Mercado Livre?
            </h2>
            <div className="space-y-3">
              {[
                'Muito fácil de usar e intuitivo.',
                'Fácil de usar, mas poderia melhorar.',
                'Difícil de usar e confuso.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q2 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q2"
                    value={option}
                    checked={answers.q2 === option}
                    onChange={(e) => handleAnswer('q2', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q2 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q2 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div key="q3" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=wide%20variety%20of%20products%20displayed%20in%20organized%20grid%20layout%20diverse%20items%20electronics%20fashion%20home%20goods%20colorful%20professional%20product%20photography&width=600&height=400&seq=103&orientation=landscape"
                alt="Variedade de Produtos"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Você acha que a plataforma oferece uma boa variedade de produtos?
            </h2>
            <div className="space-y-3">
              {[
                'Sim, tem uma excelente variedade.',
                'A variedade é boa, mas poderia ser maior.',
                'Não, sinto que faltam opções.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q3 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q3"
                    value={option}
                    checked={answers.q3 === option}
                    onChange={(e) => handleAnswer('q3', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q3 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q3 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div key="q4" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=product%20detail%20page%20with%20clear%20description%20price%20tag%20star%20ratings%20customer%20reviews%20professional%20e-commerce%20interface%20clean%20modern%20design&width=600&height=400&seq=104&orientation=landscape"
                alt="Informações do Produto"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Como você classificaria a clareza das informações sobre os produtos (descrição, preço, avaliações)?
            </h2>
            <div className="space-y-3">
              {[
                'Muito claras e completas.',
                'Boa, mas poderia ter mais detalhes.',
                'Falta clareza e informações importantes.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q4 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q4"
                    value={option}
                    checked={answers.q4 === option}
                    onChange={(e) => handleAnswer('q4', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q4 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q4 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div key="q5" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=online%20shopping%20checkout%20process%20payment%20screen%20with%20credit%20card%20icons%20secure%20payment%20interface%20modern%20e-commerce%20design%20professional&width=600&height=400&seq=105&orientation=landscape"
                alt="Processo de Compra"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Você já teve alguma dificuldade em realizar uma compra ou entender as etapas de pagamento?
            </h2>
            <div className="space-y-3">
              {[
                'Não, foi bem simples.',
                'Sim, foi razoavelmente fácil, mas com alguns desafios.',
                'Sim, tive muitas dificuldades.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q5 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q5"
                    value={option}
                    checked={answers.q5 === option}
                    onChange={(e) => handleAnswer('q5', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q5 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q5 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 6:
        return (
          <div key="q6" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=delivery%20truck%20with%20package%20fast%20shipping%20concept%20cardboard%20box%20being%20delivered%20professional%20logistics%20photography%20clean%20background&width=600&height=400&seq=106&orientation=landscape"
                alt="Prazo de Entrega"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Na sua última experiência, o que você achou do prazo de entrega dos produtos?
            </h2>
            <div className="space-y-3">
              {[
                'Atendeu totalmente às minhas expectativas.',
                'Foi razoável, mas demorou um pouco mais do que o esperado.',
                'Não atendeu, demorou muito mais do que eu esperava.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q6 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q6"
                    value={option}
                    checked={answers.q6 === option}
                    onChange={(e) => handleAnswer('q6', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q6 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q6 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 7:
        return (
          <div key="q7" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=happy%20family%20and%20friends%20group%20smiling%20together%20recommendation%20concept%20people%20sharing%20positive%20experience%20warm%20friendly%20atmosphere%20professional%20photography&width=600&height=400&seq=107&orientation=landscape"
                alt="Recomendação"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Você recomendaria o Mercado Livre para amigos ou familiares?
            </h2>
            <div className="space-y-3">
              {[
                'Sim, com certeza!',
                'Talvez, depende da experiência deles.',
                'Não, não recomendaria.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q7 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q7"
                    value={option}
                    checked={answers.q7 === option}
                    onChange={(e) => handleAnswer('q7', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q7 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q7 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 8:
        return (
          <div key="q8" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=price%20comparison%20shopping%20search%20filters%20multiple%20products%20with%20price%20tags%20best%20deals%20concept%20modern%20e-commerce%20interface%20professional&width=600&height=400&seq=108&orientation=landscape"
                alt="Busca e Comparação"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Como você classificaria a experiência de buscar e comparar preços no Mercado Livre?
            </h2>
            <div className="space-y-3">
              {[
                'Muito boa, encontrei facilmente o que procurava.',
                'Boa, mas poderia ter mais filtros e opções de comparação.',
                'Ruim, foi difícil encontrar as melhores ofertas e comparar preços.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q8 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q8"
                    value={option}
                    checked={answers.q8 === option}
                    onChange={(e) => handleAnswer('q8', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q8 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q8 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 9:
        return (
          <div key="q9" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=person%20using%20smartphone%20shopping%20online%20comfortable%20relaxed%20atmosphere%20modern%20lifestyle%20e-commerce%20app%20interface%20professional%20photography&width=600&height=400&seq=109&orientation=landscape"
                alt="Conforto de Uso"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Você se sente confortável utilizando o Mercado Livre com frequência ou preferiria que a plataforma fosse diferente de alguma maneira?
            </h2>
            <div className="space-y-3">
              {[
                'Sinto-me confortável, é a minha plataforma favorita.',
                'Sinto-me confortável, mas poderia melhorar em alguns aspectos.',
                'Não, prefiro outras plataformas que atendem melhor minhas necessidades.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q9 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q9"
                    value={option}
                    checked={answers.q9 === option}
                    onChange={(e) => handleAnswer('q9', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q9 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q9 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      case 10:
        return (
          <div key="q10" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=feedback%20suggestion%20concept%20lightbulb%20idea%20innovation%20improvement%20brainstorming%20creative%20thinking%20professional%20illustration%20modern%20design&width=600&height=400&seq=110&orientation=landscape"
                alt="Sugestões"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Se pudesse sugerir uma melhoria para o Mercado Livre, qual seria?
            </h2>
            <textarea
              value={answers.q10}
              onChange={(e) => {
                if (e.target.value.length <= 500) {
                  handleAnswer('q10', e.target.value);
                }
              }}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FFE600] focus:outline-none focus:shadow-glow text-base min-h-32 resize-none transition-all duration-300"
              placeholder="Digite sua sugestão aqui..."
            />
            <p className="text-sm text-gray-500 text-right">
              {answers.q10.length}/500 caracteres
            </p>
          </div>
        );
      case 11:
        return (
          <div key="q11" className="space-y-4 animate-fade-in">
            <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
              <img 
                src="https://readdy.ai/api/search-image?query=loyalty%20rewards%20program%20gift%20cards%20points%20stars%20badges%20customer%20benefits%20concept%20colorful%20professional%20illustration%20modern%20design&width=600&height=400&seq=111&orientation=landscape"
                alt="Programa de Fidelidade"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-900 animate-slide-in">
              Você estaria disposto a participar de programas de fidelidade ou recompensas, caso o Mercado Livre oferecesse?
            </h2>
            <div className="space-y-3">
              {[
                'Sim, adoraria ganhar recompensas por compras frequentes.',
                'Talvez, dependendo das vantagens oferecidas.',
                'Não, não tenho interesse.'
              ].map((option) => (
                <label
                  key={option}
                  className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-lg ${
                    answers.q11 === option
                      ? 'border-[#FFE600] bg-yellow-50 shadow-glow'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="q11"
                    value={option}
                    checked={answers.q11 === option}
                    onChange={(e) => handleAnswer('q11', e.target.value)}
                    className="opacity-0 absolute"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${
                    answers.q11 === option ? 'border-[#FFE600] scale-110' : 'border-gray-300'
                  }`}>
                    {answers.q11 === option && (
                      <div className="w-3 h-3 rounded-full bg-[#FFE600] animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-base text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white pb-8">
      <div className="sticky top-0 bg-white shadow-sm z-10 px-6 py-4">
        <div className="flex justify-center mb-3">
          <img 
            src="https://i.ibb.co/kVxLVqG6/Logotipo-Mercado-Livre.png" 
            alt="Logotipo Mercado Livre" 
            className="h-7 object-contain"
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-700">
            Pergunta {currentQuestion} de {totalQuestions}
          </span>
          <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
            <div
              className="bg-[#FFE600] h-2 rounded-full transition-all duration-300 animate-progress"
              style={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
            ></div>
          </div>
          <span className="text-sm font-semibold text-gray-700 animate-bounce-subtle">
            {Math.round((currentQuestion / totalQuestions) * 100)}%
          </span>
        </div>
      </div>

      <div className="px-6 pt-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-6 mb-6 hover:shadow-2xl transition-shadow duration-300">
            {currentQuestion === 1 && (
              <p className="text-base text-gray-700 mb-6 pb-6 border-b border-gray-200 animate-fade-in">
                Agora, por favor, responda algumas perguntas para nos ajudar a melhorar sua experiência!
              </p>
            )}
            {renderQuestion()}
          </div>

          {currentQuestion === 10 && (
            <div className="flex gap-3">
              <button
                onClick={handleNext}
                className="flex-1 bg-[#FFE600] hover:bg-[#FFD700] text-gray-900 font-bold text-base py-4 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-glow animate-glow"
              >
                Próxima
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bounceSubtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 10px rgba(255, 230, 0, 0.5); }
          50% { box-shadow: 0 0 20px rgba(255, 230, 0, 0.8); }
        }
        @keyframes progressGlow {
          0% { box-shadow: 0 0 5px rgba(255, 230, 0, 0.3); }
          50% { box-shadow: 0 0 15px rgba(255, 230, 0, 0.6); }
          100% { box-shadow: 0 0 5px rgba(255, 230, 0, 0.3); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-slide-in {
          animation: slideIn 0.6s ease-out forwards;
        }
        .animate-bounce-subtle {
          animation: bounceSubtle 2s ease-in-out infinite;
        }
        .animate-glow {
          animation: glowPulse 2s ease-in-out infinite;
        }
        .animate-progress {
          animation: progressGlow 2s ease-in-out infinite;
        }
        .hover\:scale-102:hover {
          transform: scale(1.02);
        }
        .shadow-glow {
          box-shadow: 0 0 15px rgba(255, 230, 0, 0.6);
        }
        .hover\:shadow-glow:hover {
          box-shadow: 0 0 20px rgba(255, 230, 0, 0.8);
        }
        .focus\:shadow-glow:focus {
          box-shadow: 0 0 20px rgba(255, 230, 0, 0.8);
        }
      `}</style>
    </div>
  );
}
