import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class SignalingGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server!: Server;

  // 누군가 서버에 접속했을 때 실행됨
  handleConnection(client: Socket) {
    console.log(`🟢 클라이언트 연결됨: ${client.id}`);
  }

  // 누군가 서버와 연결이 끊겼을 때 실행됨
  handleDisconnect(client: Socket) {
    console.log(`🔴 클라이언트 연결 끊김: ${client.id}`);
  }

  // 프론트엔드에서 'message'라는 이름으로 데이터를 보낼 때 실행됨
  @SubscribeMessage('message')
  handleMessage(@ConnectedSocket() client: Socket, @MessageBody() data: any) {
    console.log(`받은 데이터:`, data);
    // 나를 제외한 다른 모든 접속자에게 데이터를 그대로 전달 (브로드캐스팅)
    client.broadcast.emit('message', data);
  }

  @SubscribeMessage('join-room')
  handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() roomId: string,
  ) {
    // 1. 소켓을 특정 방에 넣습니다.
    client.join(roomId);
    console.log(`👤 클라이언트 ${client.id}가 방 [${roomId}]에 입장함`);

    // 2. 방에 있는 다른 사람들에게 새로운 유저가 왔다고 알림 (선택사항)
    client.to(roomId).emit('user-joined', { userId: client.id });
  }
}
