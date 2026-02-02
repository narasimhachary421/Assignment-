from rest_framework import serializers
from .models import User, Task
from django.contrib.auth.password_validation import validate_password


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'role')


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'role')

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        try:
            validate_password(password, user)
        except Exception as e:
            # Convert validation errors into serializer validation errors
            raise serializers.ValidationError({'password': [str(e)]})
        user.set_password(password)
        user.save()
        return user


class TaskSerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)

    class Meta:
        model = Task
        fields = ('id', 'title', 'description', 'owner', 'created_at', 'updated_at')
