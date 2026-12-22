import sys,bpy,addon_utils,importlib
addon_utils.enable('bl_ext.user_default.mpfb',default_set=True)
def imp(path,key):
    m=importlib.import_module('bl_ext.user_default.mpfb.'+path);return getattr(m,key)
HumanService=imp('services.humanservice','HumanService')
TargetService=imp('services.targetservice','TargetService')
HOP=imp('entities.objectproperties','HumanObjectProperties')
LocationService=imp('services.locationservice','LocationService')
