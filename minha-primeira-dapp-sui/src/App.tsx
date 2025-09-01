// Em: src/App.tsx
import { ConnectButton, useCurrentAccount, useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { useState } from 'react';

function App() {
  const currentAccount = useCurrentAccount();
  const { mutate: signAndExecuteTransaction, isPending } = useSignAndExecuteTransaction();
  const [packageId, setPackageId] = useState('0x75463469e7e00e64a0b1553dc62c240aa25e1cf3faae073062b2b30608ed666e'); // Deixamos vazio para o aluno preencher

  function handleMint() {
    if (!packageId || !packageId.startsWith('0x')) {
      alert('Por favor, insira um Package ID válido.');
      return;
    }

    const txb = new Transaction();
    txb.moveCall({
      target: `${packageId}::meu_nft::mint`,
      arguments: [
        txb.pure.string('Meu Primeiro NFT na Aula!'),
        txb.pure.string('Construído ao vivo com a comunidade Sui Brasil!'),
        txb.pure.string('https://i.ibb.co/Gh23rVq/Screenshot-2025-08-30-at-11-50-51-Screenshot-by-Lightshot.png'), // coloca a URL
      ],
    });

    signAndExecuteTransaction(
      { transaction: txb },
      {
        onSuccess: (result) => {
          alert(`NFT mintado com sucesso! Veja no explorer: https://suiscan.xyz/devnet/tx/${result.digest}`);
        },
        onError: (error) => {
          alert(`Erro ao mintar NFT: ${error.message}`);
        },
      }
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Sui NFT dApp</h1>
        <ConnectButton />
      </header>
      
      <hr style={{ margin: '20px 0' }} />

      <main>
        {!currentAccount ? (
          <p>Por favor, conecte sua carteira para começar.</p>
        ) : (
          <div>
            <h2>Carteira Conectada</h2>
            <p style={{ wordBreak: 'break-all' }}>Endereço: {currentAccount.address}</p>
            
            <hr style={{ margin: '20px 0' }} />

            <h2>Mintar NFT</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '500px' }}>
              <label>Package ID do seu Smart Contract:</label>
              <input
                type="text"
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                placeholder="Cole o Package ID da Etapa 2 aqui"
                style={{ padding: '8px', fontSize: '14px' }}
              />
              <button
                onClick={handleMint}
                disabled={isPending || !packageId}
                style={{ padding: '10px', cursor: 'pointer', fontSize: '16px' }}
              >
                {isPending ? 'Mintando...' : 'Mintar NFT'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;