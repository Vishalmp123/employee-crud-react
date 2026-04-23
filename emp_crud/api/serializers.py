from rest_framework import serializers
from api.models import *

class EmployeeSerializers(serializers.ModelSerializer):
    class Meta:
        model=Employee
        fields="__all__"

    def get_picture(self, obj):
        request = self.context.get('request')
        if obj.picture:
            return request.build_absolute_uri(obj.picture.url)
        return None