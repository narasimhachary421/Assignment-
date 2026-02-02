from rest_framework import viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Task, User
from .serializers import TaskSerializer, RegisterSerializer, UserSerializer
from .permissions import IsAdminOrOwner
from rest_framework_simplejwt.views import TokenObtainPairView


class RegisterView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)


class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all().order_by('-created_at')
    serializer_class = TaskSerializer

    def get_permissions(self):
        # Allow any authenticated user to list and retrieve their tasks.
        # Creation is allowed for authenticated users. Update/delete require admin or owner.
        if self.action in ['list', 'retrieve', 'create']:
            return [permissions.IsAuthenticated()]
        if self.action in ['update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated(), IsAdminOrOwner()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role == 'admin':
            return Task.objects.all().order_by('-created_at')
        return Task.objects.filter(owner=user).order_by('-created_at')
